import {
  MousePointer2,
  Hand,
  ZoomIn,
  ZoomOut,
  Maximize,
} from "lucide-react";

type Props = {
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
};

export default function CanvasToolbar({
  zoom,
  onZoomIn,
  onZoomOut,
}: Props) {
  return (
    <div className="h-14 bg-zinc-900 border-b border-zinc-800 flex items-center gap-2 px-4">

      <ToolbarButton>
        <MousePointer2 size={18} />
      </ToolbarButton>

      <ToolbarButton>
        <Hand size={18} />
      </ToolbarButton>

      <div className="w-px h-6 bg-zinc-700 mx-2" />

      <ToolbarButton onClick={onZoomIn}>
        <ZoomIn size={18} />
      </ToolbarButton>

      <ToolbarButton onClick={onZoomOut}>
        <ZoomOut size={18} />
      </ToolbarButton>

      <ToolbarButton>
        <Maximize size={18} />
      </ToolbarButton>

      <div className="ml-auto text-sm text-zinc-400">
        Zoom {zoom}%
      </div>

    </div>
  );
}

function ToolbarButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-10 h-10 rounded-lg bg-zinc-800 hover:bg-cyan-500 hover:text-black transition flex items-center justify-center text-zinc-300"
    >
      {children}
    </button>
  );
}