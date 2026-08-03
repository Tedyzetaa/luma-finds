import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-base">
      <Header />
      <div className="flex flex-1 flex-col items-center justify-center px-5 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-textmuted">404 Error</p>
        <h1 className="mt-3 font-display text-3xl italic text-ink">
          This find is no longer available.
        </h1>
        <p className="mt-2 text-sm text-inkmuted">
          The item may have been removed or the link may be incorrect.
        </p>
        <Link
          href="/"
          className="focus-ring mt-6 rounded-full bg-cta px-6 py-3 text-sm font-semibold text-buttonText transition hover:bg-greendark"
        >
          Return to the storefront
        </Link>
      </div>
      <Footer />
    </div>
  );
}
