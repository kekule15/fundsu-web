"use client";
import { CheckCircle2, Heart, Lock, Users } from "lucide-react";
import { Campaign } from "@/types/campaign";
import "../styles/CampaignCard.css";
import { lamportsToSol } from "@/utils/converters";
import { GeneratedBanner } from "./GeneratedBanner";

function formatSol(lamports: number) {
  const sol = lamportsToSol(lamports);
  return Number.isInteger(sol) ? String(sol) : sol.toFixed(4).replace(/0+$/, "").replace(/\.$/, "");
}

export function CampaignCard({ campaign }: { campaign: Campaign }) {
  const rawPercent =
    campaign.target_amount > 0
      ? (campaign.current_amount / campaign.target_amount) * 100
      : 0;
  const percent = Math.min(100, Math.max(0, rawPercent));
  const status = campaign.closed
    ? { label: "Closed", className: "is-closed" }
    : campaign.locked
      ? { label: "Locked until goal", className: "is-locked" }
      : { label: "Goal reached", className: "is-funded" };

  return (
    <article className="campaign-card">
      <div className="campaign-image-container">
        {campaign.image_url ? <img src={campaign.image_url} alt={campaign.title} /> : <GeneratedBanner title={campaign.title} seed={campaign.campaign_wallet_key || campaign.title} />}
        <span className={`campaign-status-pill ${status.className}`}>
          {campaign.closed ? <CheckCircle2 size={13} /> : <Lock size={13} />}
          {status.label}
        </span>
        {campaign.category && <span className="campaign-category">{campaign.category}</span>}
      </div>
      <div className="campaign-card-content">
        <h3>{campaign.title}</h3>
        <p className="campaign-description">{campaign.description}</p>
        <div className="progress-container">
          <div className="progress-bar" role="progressbar" aria-valuenow={Math.round(percent)} aria-valuemin={0} aria-valuemax={100}>
            <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
          </div>
          <div className="progress-text">
            <span className="progress-percent">{Math.round(rawPercent)}% funded</span>
            <small>{formatSol(campaign.current_amount)} / {formatSol(campaign.target_amount)} SOL</small>
          </div>
        </div>
        <div className="campaign-stats">
          <span><Users size={14} /> {campaign.contributors_count || 0} contributions</span>
          <span><Heart size={14} /> {campaign.likes || 0}</span>
          <span className="campaign-author" title={campaign.author}>
            {campaign.author.slice(0, 4)}…{campaign.author.slice(-4)}
          </span>
        </div>
      </div>
    </article>
  );
}
