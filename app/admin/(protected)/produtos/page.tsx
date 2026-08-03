import Link from "next/link";
import { listProducts, getCategorias } from "@/lib/db";
import InventoryTable from "./InventoryTable";

export default async function InventarioPage() {
  const [produtos, categorias] = await Promise.all([
    listProducts({}),
    getCategorias()
  ]);

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl italic text-ink">Inventory</h1>
          <p className="mt-1 text-sm text-inkmuted">
            Add, edit, and manage storefront items.
          </p>
        </div>
        <Link
          href="/admin/produtos/novo"
          className="focus-ring rounded-full bg-cta px-5 py-2.5 text-sm font-semibold text-buttonText transition hover:bg-greendark"
        >
          + New item
        </Link>
      </div>

      <div className="mt-6">
        <InventoryTable itensIniciais={produtos} categoriasIniciais={categorias} />
      </div>
    </div>
  );
}
