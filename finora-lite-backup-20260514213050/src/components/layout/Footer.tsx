import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-outline/5">
      <div className="w-full py-12 px-margin-desktop flex flex-col md:flex-row justify-between items-center max-w-container-max mx-auto">
        <div className="mb-8 md:mb-0">
          <Link href="/" className="text-2xl font-black text-primary tracking-tighter">
            Finora Lite
          </Link>
          <p className="text-sm font-medium text-on-surface-variant/50 mt-2">
            © 2024 Finora Fintech Solutions. All rights reserved.
          </p>
        </div>
        <div className="flex gap-10">
          <Link className="text-sm font-bold text-on-surface-variant/60 hover:text-primary transition-all" href="#">
            Privacy Policy
          </Link>
          <Link className="text-sm font-bold text-on-surface-variant/60 hover:text-primary transition-all" href="#">
            Terms of Service
          </Link>
          <Link className="text-sm font-bold text-on-surface-variant/60 hover:text-primary transition-all" href="#">
            Cookie Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
