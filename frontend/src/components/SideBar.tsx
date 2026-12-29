"use client";

import { Megaphone, Plus, Rss, UserRound, Wallet, X } from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";
import { Logo } from "./Logo";
import "../styles/shell.css";
import { useAuth } from "@/context/AuthContext";
import { SidebarPages } from "@/utils/sidebar_utils";

const SIDEBAR_LINKS = [
  { label: SidebarPages.FEEDS, Icon: Rss },
  { label: SidebarPages.MY_CAMPAIGNS, Icon: Megaphone },
  { label: SidebarPages.WALLET, Icon: Wallet },
  { label: SidebarPages.PROFILE, Icon: UserRound },
] as const;

export function Sidebar() {
  const { activeItem, setActiveItem, isSidebarOpen, toggleSidebar } = useSidebar();
  const { user, balance } = useAuth();
  const shortAddress = user?.wallet_address ? `${user.wallet_address.slice(0, 6)}…${user.wallet_address.slice(-4)}` : null;

  const goTo = (label: string) => {
    setActiveItem(label);
    if (window.innerWidth < 1024 && isSidebarOpen) toggleSidebar();
  };

  return (
    <>
      {isSidebarOpen && <div className="sidebar-overlay" onClick={toggleSidebar} />}
      <aside className={`sidebar ${isSidebarOpen ? "sidebar-open" : ""}`} aria-label="Primary">
        <div className="sidebar-header">
          <button className="sidebar-logo" onClick={() => goTo(SidebarPages.FEEDS)} aria-label="FundsU home">
            <Logo size={42} />
          </button>
          <button className="sidebar-close" onClick={toggleSidebar} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-links">
          {SIDEBAR_LINKS.map(({ label, Icon }) => (
            <button
              key={label}
              className={`sidebar-link ${activeItem === label ? "active" : ""}`}
              onClick={() => goTo(label)}
              aria-current={activeItem === label ? "page" : undefined}
            >
              <Icon size={20} />
              {label}
            </button>
          ))}
        </nav>

        <div className="sidebar-cta">
          <button onClick={() => goTo(SidebarPages.MY_CAMPAIGNS)}>
            <Plus size={18} /> Start a campaign
          </button>
        </div>

        <div className="sidebar-wallet">
          <span className="sw-label">{user ? "Wallet balance" : "Browsing as guest"}</span>
          <div className="sw-balance">{user ? `${balance ?? 0} SOL` : "— SOL"}</div>
          {shortAddress && <div className="sw-address">{shortAddress}</div>}
          <span className="network-badge"><span className="network-dot" /> Solana Devnet</span>
        </div>
        <div className="sidebar-footer">
          <p>Campaigns stay locked on-chain until their goal is reached.</p>
        </div>
      </aside>
      <nav className="mobile-tabbar" aria-label="Primary mobile">
        {SIDEBAR_LINKS.slice(0, 2).map(({ label, Icon }) => (
          <button key={label} className={`mobile-tab ${activeItem === label ? "active" : ""}`} onClick={() => goTo(label)}>
            <Icon size={20} />{label}
          </button>
        ))}
        <button className="mobile-tab-create" onClick={() => goTo(SidebarPages.MY_CAMPAIGNS)} aria-label="Start a campaign">
          <Plus size={22} />
        </button>
        {SIDEBAR_LINKS.slice(2).map(({ label, Icon }) => (
          <button key={label} className={`mobile-tab ${activeItem === label ? "active" : ""}`} onClick={() => goTo(label)}>
            <Icon size={20} />{label}
          </button>
        ))}
      </nav>
    </>
  );
}
