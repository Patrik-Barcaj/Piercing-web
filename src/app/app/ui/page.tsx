export default function UiPlaygroundPage() {
  return (
    <main className="p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold">UI Playground</h1>
        <p className="text-sm text-gray-500">
          Tu budeme postupne testovať všetky elementy projektu.
        </p>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">1) Buttons (placeholder)</h2>
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 rounded-md border">Default</button>
          <button className="px-4 py-2 rounded-md bg-black text-white">
            Primary
          </button>
          <button className="px-4 py-2 rounded-md border opacity-50" disabled>
            Disabled
          </button>
        </div>
      </section>
    </main>
  );
}
