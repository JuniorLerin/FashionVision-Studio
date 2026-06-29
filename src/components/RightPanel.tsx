import LayersPanel from "./LayersPanel";
import {
  WandSparkles,
  Eraser,
  Shirt,
  ImageUp,
} from "lucide-react";

export default function RightPanel() {
  return (
    <aside className="w-80 bg-zinc-950 border-l border-zinc-800 p-6 overflow-y-auto">

      <h2 className="text-white text-xl font-bold mb-6">
        Ferramentas IA
      </h2>

      <div className="space-y-3">

        <button className="w-full flex items-center gap-3 bg-zinc-900 hover:bg-zinc-800 rounded-xl p-4 transition text-zinc-300">
          <Eraser size={20}/>
          Remover Fundo
        </button>

        <button className="w-full flex items-center gap-3 bg-zinc-900 hover:bg-zinc-800 rounded-xl p-4 transition text-zinc-300">
          <Shirt size={20}/>
          Trocar Roupa
        </button>

        <button className="w-full flex items-center gap-3 bg-zinc-900 hover:bg-zinc-800 rounded-xl p-4 transition text-zinc-300">
          <ImageUp size={20}/>
          Melhorar Imagem
        </button>

        <button className="w-full flex items-center gap-3 bg-cyan-500 hover:bg-cyan-400 rounded-xl p-4 transition text-black font-semibold">
          <WandSparkles size={20}/>
          Gerar com IA
        </button>

      </div>

      <div className="mt-10">
  <LayersPanel />
</div>

    </aside>
  );
}