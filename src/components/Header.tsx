export default function Header() {
  return (
    <header className="h-16 border-b border-zinc-800 bg-zinc-900 flex items-center justify-between px-6">
      <h1 className="text-2xl font-bold">
        FashionVision Studio
      </h1>

      <button className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-lg font-semibold transition">
        Novo Projeto
      </button>
    </header>
  );
}