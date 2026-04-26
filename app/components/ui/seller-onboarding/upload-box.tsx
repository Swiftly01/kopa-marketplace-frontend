import { CreditCard, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

export default function UploadBox({ label }: { label: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const acceptFile = (f: File | undefined | null) => {
    if (!f) return;
    if (!f.type.startsWith("image/")) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const clear = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (preview) URL.revokeObjectURL(preview);
    setFile(null);
    setPreview(null);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => inputRef.current?.click()}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        acceptFile(e.dataTransfer.files?.[0]);
      }}
      className={[
        "group relative flex aspect-4/3 cursor-pointer flex-col items-center justify-center gap-2 overflow-hidden rounded-2xl border-2 border-dashed p-4 text-center transition-colors",
        isDragging
          ? "border-primary bg-primary/5"
          : preview
            ? "border-primary/60 bg-background"
            : "border-border bg-muted/20 hover:border-primary/40 hover:bg-muted/40",
      ].join(" ")}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => acceptFile(e.target.files?.[0])}
      />

      {preview ? (
        <>
          <Image src={preview} alt={label} className="absolute inset-0 object-cover w-full h-full" />
          <div className="absolute inset-x-0 bottom-0 p-2 text-left bg-linear-to-t from-black/70 to-transparent">
            <div className="truncate text-[11px] font-semibold text-white">{label}</div>
            <div className="truncate text-[10px] text-white/80">{file?.name}</div>
          </div>
          <button
            type="button"
            onClick={clear}
            className="absolute flex items-center justify-center w-6 h-6 rounded-full shadow-sm right-2 top-2 bg-background/90 text-foreground hover:bg-background"
            aria-label="Remove file"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </>
      ) : (
        <>
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-background">
            <CreditCard className="w-5 h-5 text-muted-foreground" />
          </div>
          <div className="text-sm font-semibold">{label}</div>
          <div className="text-[11px] text-muted-foreground">
            {isDragging ? "Drop image here" : "Click to upload or drag and drop"}
          </div>
        </>
      )}
    </div>
  );
}
