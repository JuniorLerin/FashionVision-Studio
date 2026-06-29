import { useState } from "react";
import type { CanvasImage } from "../types/canvas";

export function useCanvas() {
  const [images, setImages] = useState<CanvasImage[]>([]);

  return {
    images,
    setImages,
  };
}