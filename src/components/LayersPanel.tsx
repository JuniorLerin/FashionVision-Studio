import { Image as ImageIcon, Trash2 } from "lucide-react";
import { useEditorStore } from "../store/editorStore";

export default function LayersPanel() {
  const {
    images,
    selectedId,
    selectImage,
    removeImage,
  } = useEditorStore();

  return (
    <div>
      <h2 className="text-white text-xl font-bold mb-4">
        Camadas
      </h2>

      {images.length === 0 && (
        <p className="text-zinc-500 text-sm">
          Nenhuma imagem carregada.
        </p>
      )}

      <div className="space-y-2">
        {images.map((image) => (
          <div
            key={image.id}
            className={`flex items-center justify-between rounded-lg p-3 transition ${
              selectedId === image.id
                ? "bg-cyan-500 text-black"
                : "bg-zinc-900 text-zinc-300"
            }`}
          >
            <button
              onClick={() => selectImage(image.id)}
              className="flex items-center gap-3 flex-1 text-left"
            >
              <ImageIcon size={18} />
              <span className="truncate">{image.name}</span>
            </button>

            <button
              onClick={() => removeImage(image.id)}
              className="hover:text-red-500 transition"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}