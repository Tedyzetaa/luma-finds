import Link from "next/link";
import { getStats, listProducts } from "@/lib/db";

export default async function AdminDashboardPage() {
  const stats = await getStats();
  const recentes = (await listProducts({})).slice(0, 5);

  const cards = [
    { label: "Items in catalog", valor: stats.total, cor: "text-ink" },
    { label: "Active on storefront", valor: stats.ativos, cor: "text-cta" },
    { label: "Inactive / paused", valor: stats.inativos, cor: "text-inkmuted" },
    { label: "Featured", valor: stats.destaques, cor: "text-textmuted" }
  ];

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-2xl italic text-ink">Dashboard</h1>
          <p className="mt-1 text-sm text-inkmuted">
            Live view of the Luma Finds catalog.
          </p>
        </div>
        <Link
          href="/admin/produtos/novo"
          className="focus-ring rounded-full bg-cta px-5 py-2.5 text-sm font-semibold text-buttonText transition hover:bg-greendark"
        >
          + New item
        </Link>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-card border border-line bg-white p-5 shadow-card">
            <p className={`font-display text-3xl ${c.cor}`}>{c.valor}</p>
            <p className="mt-1 text-xs uppercase tracking-wide text-inkmuted">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-lg italic text-ink">Recent items</h2>
          <Link href="/admin/produtos" className="focus-ring text-sm text-cta hover:underline">
            Full inventory →
          </Link>
        </div>

        <div className="mt-4 overflow-hidden rounded-card border border-line bg-white shadow-card">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-line bg-secondary text-xs uppercase tracking-wide text-inkmuted">
              <tr>
                <th className="px-4 py-3 font-medium">Item</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody>
              {recentes.map((p) => (
                <tr key={p.id} className="border-b border-line last:border-0">
                  <td className="px-4 py-3">
                    <Link href={`/admin/produtos/${p.id}`} className="focus-ring font-medium text-ink hover:text-green">
                      {p.titulo}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-inkmuted">{p.categoria}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`rounded-full px-2 py-1 text-xs font-medium ${
                        p.ativo ? "bg-accent/70 text-text" : "bg-alert/10 text-alert"
                      }`}
                    >
                      {p.ativo ? "Active" : "Paused"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-inkmuted">
                    {new Date(p.atualizadoEm).toLocaleDateString("en-US")}
                  </td>
                </tr>
              ))}
              {recentes.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-8 text-center text-inkmuted">
                    No items have been added yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
