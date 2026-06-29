import { Stage, Layer } from "react-konva";

import CanvasToolbar from "./CanvasToolbar";
import UploadButton from "./UploadButton";
import SelectableImage from "./SelectableImage";

import { useEditorStore } from "../../store/editorStore";
import type { CanvasImage } from "../../types/canvas";

export default function Canvas() {
  const { images, addImage } = useEditorStore();

  const handleUpload = (src: string) => {
    const newImage: CanvasImage = {
      id: crypto.randomUUID(),
      name: `Imagem ${images.length + 1}`,
      src,

      x: 200,
      y: 100,

      width: 500,
      height: 650,

      rotation: 0,
      opacity: 1,

      locked: false,
      visible: true,
    };

    addImage(newImage);
  };

  return (
    <div className="flex flex-col h-full bg-zinc-800">
      <CanvasToolbar
        zoom={100}
        onZoomIn={() => {}}
        onZoomOut={() => {}}
      />

      <div className="p-4 flex justify-end">
        <UploadButton onUpload={handleUpload} />
      </div>

      <div className="flex-1 flex items-center justify-center">
        <Stage
          width={1100}
          height={700}
          style={{
            background: "#3b3b3b",
            borderRadius: "12px",
          }}
        >
          <Layer>
            {images
              .filter((image) => image.visible)
              .map((image) => (
                <SelectableImage
                  key={image.id}
                  id={image.id}
                  src={image.src}
                  x={image.x}
                  y={image.y}
                  width={image.width}
                  height={image.height}
                  rotation={image.rotation}
                  opacity={image.opacity}
                />
              ))}
          </Layer>
        </Stage>
      </div>
    </div>
  );
}