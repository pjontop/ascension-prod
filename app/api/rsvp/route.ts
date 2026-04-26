import { after } from "next/server";
import { getPool } from "@/lib/db";
import { getRedis } from "@/lib/redis";
import { checkEmail } from "@/lib/email";

const RSVP_SET = "rsvps";

async function syncToPostgres(email: string) {
  try {
    await getPool().query(
      `INSERT INTO rsvps (email, submitted_at, created_at, updated_at)
       VALUES ($1, NOW(), NOW(), NOW())
       ON CONFLICT (email) DO NOTHING`,
      [email],
    );
  } catch (err) {
    console.error("rsvp postgres sync failed", email, err);
  }
}

export async function POST(request: Request) {
  const { email } = (await request.json().catch(() => ({}))) as {
    email?: unknown;
  };

  const result = await checkEmail(email);
  if (!result.valid) {
    return Response.json(
      { success: false, error: result.reason },
      { status: 400 },
    );
  }

  const normalized = (email as string).trim().toLowerCase();

  // Fast path: Redis write + background Postgres sync
  try {
    const added = await getRedis().sadd(RSVP_SET, normalized);
    if (added === 0) {
      return Response.json(
        { success: false, error: "You're already on the list!" },
        { status: 409 },
      );
    }
    after(() => syncToPostgres(normalized));
    return Response.json({ success: true });
  } catch (redisErr) {
    console.error("redis unavailable, falling back to postgres", redisErr);
  }

  // Fallback: direct Postgres write
  try {
    const pgResult = await getPool().query(
      `INSERT INTO rsvps (email, submitted_at, created_at, updated_at)
       VALUES ($1, NOW(), NOW(), NOW())
       ON CONFLICT (email) DO NOTHING`,
      [normalized],
    );
    if (pgResult.rowCount === 0) {
      return Response.json(
        { success: false, error: "You're already on the list!" },
        { status: 409 },
      );
    }
    return Response.json({ success: true });
  } catch (err) {
    console.error("rsvp insert failed", err);
    return Response.json(
      { success: false, error: "Couldn't save RSVP. Try again." },
      { status: 500 },
    );
  }
}
