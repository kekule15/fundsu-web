"use client";
import { useRef, useState } from "react";
import { ImagePlus, Loader2 } from "lucide-react";
import "../styles/image-upload.css";

interface Props {
  folder: "fundsu/profiles" | "fundsu/campaigns";
  value?: string;
  onUploaded: (secureUrl: string) => void;
  label: string;
  aspect?: "square" | "banner";
}

const MAX_BYTES = 8 * 1024 * 1024;

export function ImageUpload({ folder, value, onUploaded, label, aspect = "banner" }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setError(null);
    if (!file.type.startsWith("image/")) { setError("Choose an image file."); return; }
    if (file.size > MAX_BYTES) { setError("Image must be under 8 MB."); return; }
    setUploading(true);
    try {
      const signRes = await fetch("/api/cloudinary-sign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ folder }),
      });
      const sign = await signRes.json();
      if (!signRes.ok) throw new Error(sign.error || "Could not sign upload.");
      const form = new FormData();
      form.append("file", file);
      form.append("api_key", sign.apiKey);
      form.append("timestamp", String(sign.timestamp));
      form.append("folder", sign.folder);
      form.append("signature", sign.signature);
      const upRes = await fetch(`https://api.cloudinary.com/v1_1/${sign.cloudName}/image/upload`, { method: "POST", body: form });
      const uploaded = await upRes.json();
      if (!upRes.ok || !uploaded.secure_url) throw new Error(uploaded?.error?.message || "Upload failed.");
      onUploaded(uploaded.secure_url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="image-upload">
      <span className="image-upload-label">{label}</span>
      <button type="button" className={`image-upload-drop ${aspect}`} onClick={() => inputRef.current?.click()} disabled={uploading}>
        {value ? <img src={value} alt="Uploaded preview" /> : null}
        <span className="image-upload-overlay">
          {uploading ? <Loader2 className="spin" size={20} /> : <ImagePlus size={20} />}
          {uploading ? "Uploading…" : value ? "Replace image" : "Upload image"}
        </span>
      </button>
      <input ref={inputRef} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void handleFile(f); }} />
      {error && <p className="error-text" role="alert">{error}</p>}
    </div>
  );
}
