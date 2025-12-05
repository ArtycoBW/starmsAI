export default function Trusted() {
  const brands = [
    "Sempre Health","Lawyer.com","Wrench","StorageVault","Asbury",
    "Capsule","Spare","Everise","SWITCH","tripleten","HONK","The Hotels Network",
    "gifthealth","Matic","Wonolo","rely"
  ];
  return (
    <section className="py-10">
      <div className="container mx-auto px-4">
        <p className="mb-6 text-center text-xs font-semibold tracking-wider text-gray-500">
          TRUSTED BY
        </p>
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 text-gray-400 sm:grid-cols-3 md:grid-cols-4">
          {brands.map(b => (
            <div key={b} className="flex items-center justify-center rounded-md border bg-gray-50/60 p-3">
              <span className="text-sm">{b}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
