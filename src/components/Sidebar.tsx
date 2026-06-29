import {
  LayoutDashboard,
  FolderKanban,
  Sparkles,
  Images,
  History,
  Settings,
} from "lucide-react";

const items = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: FolderKanban, label: "Projetos" },
  { icon: Sparkles, label: "Gerador IA" },
  { icon: Images, label: "Biblioteca" },
  { icon: History, label: "Histórico" },
  { icon: Settings, label: "Configurações" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-zinc-950 border-r border-zinc-800 p-5">

      <h2 className="text-zinc-500 text-xs uppercase tracking-widest mb-6">
        Navegação
      </h2>

      <nav className="space-y-2">

        {items.map(({ icon: Icon, label }, index) => (
          <button
            key={label}
            className={`w-full flex items-center gap-3 rounded-xl px-4 py-3 transition-all
              ${
                index === 0
                  ? "bg-cyan-500 text-black font-semibold"
                  : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
              }`}
          >
            <Icon size={20} />
            {label}
          </button>
        ))}

      </nav>

    </aside>
  );
}