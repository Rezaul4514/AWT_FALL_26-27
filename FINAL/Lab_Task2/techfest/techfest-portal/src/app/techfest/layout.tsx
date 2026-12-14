import Link from "next/link";

const links = [
  { href: "/techfest", label: "Home" },
  { href: "/techfest/events", label: "Events" },
  { href: "/techfest/register", label: "Register" },
];

export default function TechFestLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-stone-100 text-slate-900">
      <nav className="flex flex-wrap items-center justify-between gap-3 bg-emerald-950 px-6 py-4 text-white">
        <Link href="/techfest" className="text-lg font-bold">
          AIUB Tech Fest
        </Link>
        <ul className="flex gap-4 text-sm md:gap-6 md:text-base">
          {links.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="transition-colors hover:text-sky-400">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <main className="mx-auto max-w-6xl px-4 py-8 md:px-6">{children}</main>
    </div>
  );
}
