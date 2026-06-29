export interface CanvasImage {
  id: string;
  name: string;

  src: string;

  x: number;
  y: number;

  width: number;
  height: number;

  rotation: number;

  opacity: number;

  visible: boolean;

  locked: boolean;
}