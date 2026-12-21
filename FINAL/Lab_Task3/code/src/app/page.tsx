import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-3xl font-bold">AIUB Transport Pass</h1>
      <p className="text-slate-600">Apply for your monthly bus pass online.</p>
      <Link
        href="/transport"
        className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700"
      >
        Apply for a pass
      </Link>
    </main>
  );
}
