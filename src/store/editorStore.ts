import { create } from "zustand";
import type { CanvasImage } from "../types/canvas";

interface EditorState {
  images: CanvasImage[];
  selectedId: string | null;

  addImage: (image: CanvasImage) => void;
  removeImage: (id: string) => void;
  duplicateImage: (id: string) => void;
  selectImage: (id: string | null) => void;
  updateImage: (id: string, data: Partial<CanvasImage>) => void;
}

export const useEditorStore = create<EditorState>((set) => ({
  images: [],
  selectedId: null,

  addImage: (image) =>
    set((state) => ({
      images: [...state.images, image],
    })),

  removeImage: (id) =>
    set((state) => ({
      images: state.images.filter((img) => img.id !== id),
      selectedId:
        state.selectedId === id ? null : state.selectedId,
    })),

  duplicateImage: (id) =>
    set((state) => {
      const image = state.images.find((img) => img.id === id);

      if (!image) return state;

      const copy: CanvasImage = {
        ...image,
        id: crypto.randomUUID(),
        name: `${image.name} (Cópia)`,
        x: image.x + 30,
        y: image.y + 30,
      };

      return {
        images: [...state.images, copy],
        selectedId: copy.id,
      };
    }),

  selectImage: (id) =>
    set({
      selectedId: id,
    }),

  updateImage: (id, data) =>
    set((state) => ({
      images: state.images.map((img) =>
        img.id === id ? { ...img, ...data } : img
      ),
    })),
}));