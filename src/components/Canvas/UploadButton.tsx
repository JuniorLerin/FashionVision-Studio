type UploadButtonProps = {
  onUpload: (src: string) => void;
};

export default function UploadButton({ onUpload }: UploadButtonProps) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const url = URL.createObjectURL(file);

    onUpload(url);
  };

  return (
    <label className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-4 py-2 rounded-lg cursor-pointer transition">
      Carregar
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleChange}
      />
    </label>
  );
}