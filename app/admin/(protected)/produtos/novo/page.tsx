import { getCategorias } from "@/lib/db";
import ProductForm from "../ProductForm";

export default async function NovoProdutoPage() {
  const categorias = await getCategorias();

  return (
    <div>
      <h1 className="font-display text-2xl italic text-ink">New item</h1>
      <p className="mt-1 text-sm text-inkmuted">
        Add a fresh find to the storefront.
      </p>
      <div className="mt-6">
        <ProductForm categoriasExistentes={categorias} />
      </div>
    </div>
  );
}
