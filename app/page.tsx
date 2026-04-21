export default function Home() {
  return (
    <main
      className="flex flex-1 items-center justify-center px-6 py-16"
      style={{
        backgroundImage: 'url("/noise.svg"), url("/bg.avif")',
        backgroundPosition: "center, center",
        backgroundRepeat: "no-repeat, no-repeat",
        backgroundSize: "cover, cover",
      }}
    >
    </main>
  );
}
