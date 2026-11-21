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
      className="font-display text-2xl md:text-3xl font-medium tracking-tight mt-10 mb-4 border-b border-line pb-2"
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

export function HyhNav() {
  const link = "underline underline-offset-4";
  return (
    <nav aria-label="Hold Your Horses pages" className="flex flex-wrap gap-x-6 gap-y-2 text-base pt-6 border-t border-line mt-12">
      <Link className={link} href="/holdyourhorses">
        Game and support
      </Link>
      <Link className={link} href="/holdyourhorses/privacy">
        Privacy policy
      </Link>
      <Link className={link} href="/holdyourhorses/terms">
        Terms of use
      </Link>
    </nav>
  );
}
