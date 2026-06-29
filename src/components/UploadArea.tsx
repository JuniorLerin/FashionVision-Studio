import { UploadCloud } from "lucide-react";

type UploadAreaProps = {
  onSelect: (file: File) => void;
};

export default function UploadArea({ onSelect }: UploadAreaProps) {
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (file) {
      onSelect(file);
    }
  }

  return (
    <label className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-zinc-700 rounded-3xl cursor-pointer hover:border-cyan-500 transition">

      <UploadCloud size={60} className="text-cyan-400 mb-5" />

      <h2 className="text-3xl font-bold text-white">
        Arraste ou selecione uma imagem
      </h2>

      <p className="text-zinc-400 mt-3">
        PNG, JPG ou WEBP
      </p>

      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
    </label>
  );
}