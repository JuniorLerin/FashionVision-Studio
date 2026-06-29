import { Image } from "react-konva";
import useImage from "use-image";

type Props = {
  src: string;
};

export default function ImageLayer({ src }: Props) {
  const [image] = useImage(src);

  if (!image) return null;

  return (
    <Image
      image={image}
      x={200}
      y={100}
      width={500}
      height={650}
      draggable
    />
  );
}