import { checkEmail } from "@/lib/email";

export async function POST(request: Request) {
  const { email } = (await request.json().catch(() => ({}))) as {
    email?: unknown;
  };
  const result = await checkEmail(email);
  return Response.json(result);
}
