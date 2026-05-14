import Link from "next/link";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 premium-glass border-b border-outline/5">
      <nav className="max-w-container-max mx-auto px-margin-desktop py-unit-md flex justify-between items-center">
        <div className="flex items-center gap-unit-md">
          <Link href="/" className="text-headline-md font-bold text-primary tracking-tight">
            Finora Lite
          </Link>
        </div>
        <div className="hidden md:flex items-center gap-unit-xl">
          <Link className="text-label-md font-medium text-on-surface-variant hover:text-primary transition-colors" href="/#features">
            Features
          </Link>
          <Link className="text-label-md font-medium text-on-surface-variant hover:text-primary transition-colors" href="/saving-tips">
            Saving Tips
          </Link>
          <Link className="text-label-md font-medium text-on-surface-variant hover:text-primary transition-colors" href="/financial-guides">
            Financial Guides
          </Link>
        </div>
        <Link href="/login" className="bg-primary-container text-white px-unit-lg py-unit-sm rounded-full font-bold text-label-md hover:brightness-95 transition-all active:scale-95 shadow-sm">
          Get Started
        </Link>
      </nav>
    </header>
  );
}
