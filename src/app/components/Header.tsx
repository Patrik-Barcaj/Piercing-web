import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b">
      <nav className="max-w-6xl mx-auto p-4 flex gap-6">
        <Link href="/" className="font-bold">
          Reservation System
        </Link>

        <Link href="/about">About</Link>
        <Link href="/services">Services</Link>
        <Link href="/pricing">Pricing</Link>
        <Link href="/contact">Contact</Link>
      </nav>
    </header>
  );
}
