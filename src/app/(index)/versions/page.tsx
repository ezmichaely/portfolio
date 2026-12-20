import Link from "next/link";

const versions = [
  { href: "/v1", name: "v1", note: "First site: purple gradients, Beaufort type" },
  { href: "/v2", name: "v2", note: "Blue and yellow redesign" },
  { href: "/v3", name: "v3", note: "Cyberpunk, no 3D (CSS only)" },
  { href: "/v4", name: "v4", note: "Cyberpunk 3D (three.js)" },
  { href: "/", name: "v5 (main)", note: "Plain and fast, text first" },
];

export default function Index() {
  return (
    <main className="min-h-screen bg-void text-lightWhite font-poppins">
      <div className="mx-auto max-w-3xl px-6 py-16 sm:py-24">
        <h1 className="font-display text-4xl sm:text-5xl font-bold">
          EZ Michael <span className="text-sun">Yucor</span>
        </h1>
        <p className="mt-3 text-lightWhite/70">Every version of this portfolio, side by side.</p>
        <ul className="mt-10 divide-y divide-lightWhite/10 border-y border-lightWhite/10">
          {versions.map((v) => (
            <li key={v.href}>
              <Link href={v.href} className="flex items-baseline justify-between gap-4 py-5 hover:text-sun transition-colors">
                <span className="font-display text-2xl font-bold">{v.name}</span>
                <span className="text-sm text-lightWhite/70">{v.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
