"use client";
import { useMemo } from "react";
import { Plus } from "lucide-react";
import { CampaignCard } from "@/components/CampaignCard";
import CampaignDetails from "./campaignDetails";
import CreateCampaign from "./createCampaign";
import "../../styles/my-campaigns.css";
import "../../styles/feed.css";
import { useCampaign } from "@/context/CampaignContext";
import { useAuth } from "@/context/AuthContext";
import ConnectWalletComponent from "@/components/ConnectWalletComponent";
import { MyCampaignsInternalViews, useSidebar } from "@/context/SidebarContext";
import type { Campaign } from "@/types/campaign";
import { lamportsToSol } from "@/utils/converters";

export default function MyCampaigns() {
  const { user } = useAuth();
  const { userCampaigns, loading, selectCampaign, selectedCampaign } = useCampaign();
  const { internalView, navigateToInternalView, goBack, internalViewHistory } = useSidebar();

  const { activeCampaigns, completedCampaigns, totalRaised } = useMemo(() => {
    const active = userCampaigns.filter((c) => c.locked && !c.closed);
    const completed = userCampaigns.filter((c) => !c.locked || c.closed);
    const raised = userCampaigns.reduce((sum, c) => sum + (c.current_amount || 0), 0);
    return { activeCampaigns: active, completedCampaigns: completed, totalRaised: raised };
  }, [userCampaigns]);

  if (!user) return <ConnectWalletComponent />;

  const handleCampaignClick = (campaign: Campaign) => {
    selectCampaign(campaign);
    navigateToInternalView(MyCampaignsInternalViews.CAMPAIGN_DETAILS, "Campaign details");
  };

  if (loading) {
    return (
      <div className="campaign-grid" aria-label="Loading your campaigns">
        {[0, 1, 2].map((i) => <div key={i} className="campaign-skeleton" />)}
      </div>
    );
  }

  if (internalView === MyCampaignsInternalViews.CREATE_CAMPAIGN) {
    return <CreateCampaign onBack={goBack} />;
  }
  if (internalView === MyCampaignsInternalViews.CAMPAIGN_DETAILS && selectedCampaign) {
    return <CampaignDetails />;
  }

  return (
    <div className="my-campaigns-page">
      <div className="insights-grid">
        <div className="insight-card"><h3>Total Campaigns</h3><p>{userCampaigns.length}</p></div>
        <div className="insight-card"><h3>Active</h3><p>{activeCampaigns.length}</p></div>
        <div className="insight-card"><h3>Completed</h3><p>{completedCampaigns.length}</p></div>
        <div className="insight-card"><h3>Total Raised</h3><p>{lamportsToSol(totalRaised)} SOL</p></div>
        <div className="insight-card"><h3>Your Contributions</h3><p>{lamportsToSol(user.total_contributions ?? 0)} SOL</p></div>
      </div>

      {userCampaigns.length === 0 ? (
        <div className="my-empty">
          <h2>No campaigns yet</h2>
          <p>Create your first campaign on Solana Devnet. Funds stay locked until your target is reached, then only you can withdraw.</p>
          <button className="feed-cta-primary" onClick={() => navigateToInternalView(MyCampaignsInternalViews.CREATE_CAMPAIGN, "Create campaign")}>
            <Plus size={16} /> Start a campaign
          </button>
        </div>
      ) : (
        <>
          <section>
            <h2 className="section-title">Active Campaigns</h2>
            {activeCampaigns.length === 0 ? (
              <p className="feed-section-empty">No active campaigns.</p>
            ) : (
              <div className="campaign-grid">
                {activeCampaigns.map((c) => (
                  <button key={c.id} className="campaign-card-button" onClick={() => handleCampaignClick(c)}>
                    <CampaignCard campaign={c} />
                  </button>
                ))}
              </div>
            )}
          </section>
          {completedCampaigns.length > 0 && (
            <section>
              <h2 className="section-title">Completed Campaigns</h2>
              <div className="campaign-grid">
                {completedCampaigns.map((c) => (
                  <button key={c.id} className="campaign-card-button" onClick={() => handleCampaignClick(c)}>
                    <CampaignCard campaign={c} />
                  </button>
                ))}
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
