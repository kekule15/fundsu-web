"use client";
import { useState } from "react";
import { Rocket } from "lucide-react";
import "../../styles/my-campaigns.css";
import { useCampaign } from "@/context/CampaignContext";
import { ImageUpload } from "@/components/ImageUpload";
import { useToast } from "@/context/ToastContext";

const TITLE_MAX = 32;
const DESCRIPTION_MAX = 500;

export default function CreateCampaign({ onBack }: { onBack: () => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const { initializeCampaign, createCampaignState, manualSync } = useCampaign();
  const toast = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length === 0 || title.length > TITLE_MAX) {
      toast.error("Check the title", `Title is required and must be at most ${TITLE_MAX} characters (on-chain limit).`);
      return;
    }
    if (description.trim().length === 0 || description.length > DESCRIPTION_MAX) {
      toast.error("Check the description", `Description is required and must be at most ${DESCRIPTION_MAX} characters (on-chain limit).`);
      return;
    }
    const target = Number(targetAmount);
    if (!Number.isFinite(target) || target <= 0) {
      toast.error("Check the target", "Target amount must be greater than 0 SOL.");
      return;
    }
    try {
      const tx = await initializeCampaign(title.trim(), description.trim(), target, imageUrl || undefined);
      toast.success("Campaign created", `Live on Solana Devnet. Transaction ${String(tx).slice(0, 12)}…`);
      await manualSync().catch(() => undefined);
      onBack();
    } catch (err) {
      toast.error("Could not create campaign", err instanceof Error ? err.message : String(err));
    }
  };

  return (
    <div className="create-campaign">
      <div className="create-campaign-card">
        <form onSubmit={handleSubmit} className="create-form">
          <label>
            Title
            <input type="text" value={title} maxLength={TITLE_MAX} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Solar Water for Aba" required />
            <span className="hint">{title.length}/{TITLE_MAX} characters — stored on-chain, also seeds the campaign address, so it must be unique for your wallet.</span>
          </label>
          <label>
            Description
            <textarea className="fixed-textarea" value={description} maxLength={DESCRIPTION_MAX} onChange={(e) => setDescription(e.target.value)} placeholder="What are you raising for, and what happens when the goal is met?" required />
            <span className="hint">{description.length}/{DESCRIPTION_MAX} characters</span>
          </label>
          <label>
            Target Amount (SOL)
            <input type="number" value={targetAmount} placeholder="0.5" min="0" step="any" onChange={(e) => setTargetAmount(e.target.value)} required />
            <span className="hint">Funds stay locked until this target is reached. Devnet SOL only.</span>
          </label>
          <ImageUpload folder="fundsu/campaigns" label="Campaign banner (optional)" value={imageUrl || undefined} onUploaded={(url) => { setImageUrl(url); toast.success("Banner uploaded"); }} aspect="banner" />
          <div>
            <button type="submit" className="submit-btn" disabled={createCampaignState}>
              {createCampaignState ? <span className="loader" /> : <><Rocket size={16} /> Create campaign</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
