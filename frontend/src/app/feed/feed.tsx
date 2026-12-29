"use client";
import { useMemo, useState } from "react";
import { Lock, Plus, Search, ShieldCheck, Sparkles, Wallet } from "lucide-react";
import { CampaignCard } from "@/components/CampaignCard";
import "../../styles/feed.css";
import CampaignDetails from "../my-campaign/campaignDetails";
import { useCampaign } from "@/context/CampaignContext";
import { FeedsInternalViews, useSidebar } from "@/context/SidebarContext";
import { SidebarPages } from "@/utils/sidebar_utils";
import { useAuth } from "@/context/AuthContext";

export default function Feed() {
  const { user } = useAuth();
  const { campaigns, loading, selectCampaign } = useCampaign();
  const { internalView, navigateToInternalView, setActiveItem } = useSidebar();
  const [query, setQuery] = useState("");

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return campaigns;
    return campaigns.filter((c) =>
      [c.title, c.description, c.category ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [campaigns, query]);

  // Same logic as before: locked = target not met yet, unlocked = closed.
  const lockedCampaigns = visible.filter((c) => c.locked === true);
  const closedCampaigns = visible.filter((c) => c.locked === false);

  const handleCampaignClick = (campaign: (typeof campaigns)[number]) => {
    selectCampaign(campaign);
    navigateToInternalView(FeedsInternalViews.CAMPAIGN_DETAILS, "Campaign details");
  };

  if (internalView === FeedsInternalViews.CAMPAIGN_DETAILS) {
    return <CampaignDetails />;
  }

  return (
    <div className="feed-home">
      <section className="feed-hero">
        <p className="feed-hero-eyebrow">
          <Sparkles size={14} /> Solana crowdfunding, funds locked on-chain
        </p>
        <h1>Back ideas. Funds unlock only when the goal is met.</h1>
        <p className="feed-hero-sub">
          Browse campaigns as a guest. Connect your wallet to contribute SOL or
          start your own campaign — contributions stay locked in the campaign
          account until its target is reached.
        </p>
        <div className="feed-hero-actions">
          <button
            className="feed-cta-primary"
            onClick={() => setActiveItem(SidebarPages.MY_CAMPAIGNS)}
          >
            <Plus size={16} /> Start a campaign
          </button>
          {!user && (
            <button
              className="feed-cta-ghost"
              onClick={() => setActiveItem(SidebarPages.WALLET)}
            >
              <Wallet size={16} /> Connect wallet
            </button>
          )}
        </div>
        <ul className="feed-hero-points">
          <li><Lock size={14} /> Locked until target</li>
          <li><ShieldCheck size={14} /> Author-only withdrawal</li>
          <li>Solana Devnet</li>
        </ul>
      </section>

      <div className="feed-toolbar">
        <label className="feed-search">
          <Search size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search campaigns"
            aria-label="Search campaigns"
          />
        </label>
      </div>

      {loading ? (
        <div className="campaign-grid" aria-label="Loading campaigns">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="campaign-skeleton" />
          ))}
        </div>
      ) : campaigns.length === 0 ? (
        <div className="no-campaigns">
          <h2>No campaigns yet</h2>
          <p>Be the first to put an idea on-chain. It takes a title, a target in SOL, and your wallet.</p>
          <button
            className="feed-cta-primary"
            onClick={() => setActiveItem(SidebarPages.MY_CAMPAIGNS)}
          >
            <Plus size={16} /> Start a campaign
          </button>
        </div>
      ) : visible.length === 0 ? (
        <div className="no-campaigns">
          <h2>No matches for “{query}”</h2>
          <p>Try a different search.</p>
          <button className="feed-cta-ghost" onClick={() => setQuery("")}>
            Clear search
          </button>
        </div>
      ) : (
        <>
          <section>
            <h2 className="feed-title">
              Ongoing Campaigns <span>{lockedCampaigns.length}</span>
            </h2>
            {lockedCampaigns.length === 0 ? (
              <p className="feed-section-empty">No ongoing campaigns match.</p>
            ) : (
              <div className="campaign-grid">
                {lockedCampaigns.map((c) => (
                  <button key={c.id} className="campaign-card-button" onClick={() => handleCampaignClick(c)}>
                    <CampaignCard campaign={c} />
                  </button>
                ))}
              </div>
            )}
          </section>
          <section>
            <h2 className="feed-title">
              Closed Campaigns <span>{closedCampaigns.length}</span>
            </h2>
            {closedCampaigns.length === 0 ? (
              <p className="feed-section-empty">No closed campaigns yet.</p>
            ) : (
              <div className="campaign-grid">
                {closedCampaigns.map((c) => (
                  <button key={c.id} className="campaign-card-button" onClick={() => handleCampaignClick(c)}>
                    <CampaignCard campaign={c} />
                  </button>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
