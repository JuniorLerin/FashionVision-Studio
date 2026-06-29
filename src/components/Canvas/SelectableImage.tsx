import { Image, Transformer } from "react-konva";
import useImage from "use-image";
import { useEffect, useRef } from "react";
import { useEditorStore } from "../../store/editorStore";

type Props = {
  id: string;
  src: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
};

export default function SelectableImage({
  id,
  src,
  x,
  y,
  width,
  height,
  rotation,
  opacity,
}: Props) {
  const [image] = useImage(src);

  const imageRef = useRef<any>(null);
  const transformerRef = useRef<any>(null);

  const {
    selectedId,
    selectImage,
  } = useEditorStore();

  const isSelected = selectedId === id;

  useEffect(() => {
    if (
      isSelected &&
      imageRef.current &&
      transformerRef.current
    ) {
      transformerRef.current.nodes([imageRef.current]);
      transformerRef.current.getLayer()?.batchDraw();
    }
  }, [isSelected]);

  if (!image) return null;

  return (
    <>
      <Image
        ref={imageRef}
        image={image}
        x={x}
        y={y}
        width={width}
        height={height}
        rotation={rotation}
        opacity={opacity}
        draggable
        onClick={() => selectImage(id)}
        onTap={() => selectImage(id)}
      />

      {isSelected && (
        <Transformer
          ref={transformerRef}
          rotateEnabled
          resizeEnabled
        />
      )}
    </>
  );
}