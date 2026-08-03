export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-base">
      <div className="mx-auto max-w-6xl px-5 py-10 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-lg italic text-ink">Luma Finds</p>
            <p className="mt-2 max-w-sm text-sm text-inkmuted">
              Carefully curated home and lifestyle products with a clean editorial
              feeling — each click takes you straight to the partner store.
            </p>
          </div>
          <div className="text-sm text-inkmuted">
            <p className="font-body font-medium text-ink">Editorial showcase</p>
            <p className="mt-2">Digital storefront · Curated catalog</p>
          </div>
        </div>
        <p className="mt-10 text-xs text-inkmuted/70">
          © {new Date().getFullYear()} Luma Finds. Featured products redirect to
          partner shops. Prices and availability are the responsibility of the
          original seller.
        </p>
      </div>
    </footer>
  );
}
