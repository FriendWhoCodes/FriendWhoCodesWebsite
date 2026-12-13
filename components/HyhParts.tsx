import Link from "next/link";

export function H1({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="font-display text-3xl md:text-4xl font-medium tracking-tight mt-10 mb-4">
      {children}
    </h1>
  );
}

export function H2({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className="scroll-mt-24 font-display text-2xl md:text-3xl font-medium tracking-tight mt-10 mb-4 border-b border-line pb-2"
    >
      {children}
    </h2>
  );
}

export function H3({ children }: { children: React.ReactNode }) {
  return <h3 className="font-display text-xl font-medium mt-6 mb-2">{children}</h3>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="mb-6 leading-relaxed text-lg">{children}</p>;
}

const pages = [
  ["", "Game"],
  ["#support", "Support"],
  ["/age", "Age guide"],
  ["/privacy", "Privacy policy"],
  ["/terms", "Terms of use"],
] as const;

export function HyhNav({ current }: { current: (typeof pages)[number][0] }) {
  return (
    <nav aria-label="Hold Your Horses pages" className="flex flex-wrap gap-x-5 gap-y-1 border-b border-line pb-3 text-base">
      {pages.map(([path, label]) => (
        <Link
          key={path}
          href={`/holdyourhorses${path}`}
          aria-current={current === path ? "page" : undefined}
          className={current === path ? "py-2 font-semibold text-ink" : "py-2 underline underline-offset-4 hover:text-accent"}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}
