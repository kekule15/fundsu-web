"use client";

import { Menu, Plus, Wallet } from "lucide-react";
import { useSidebar } from "@/context/SidebarContext";
import { userAvatarDefault } from "@/utils/media_files";
import { Logo } from "./Logo";
import { useAuth } from "@/context/AuthContext";
import { CircularImage } from "./CircularAvatar";
import "../styles/shell.css";
import { SidebarPages } from "@/utils/sidebar_utils";

export function Navbar() {
  const { setActiveItem, toggleSidebar } = useSidebar();
  const { user } = useAuth();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <button className="menu-button" onClick={toggleSidebar} aria-label="Open menu">
            <Menu size={20} />
          </button>
          <button
            className="logo-link mobile-logo"
            onClick={() => setActiveItem(SidebarPages.FEEDS)}
            aria-label="FundsU home"
          >
            <Logo size={38} />
          </button>
          <div className="greeting">
            <span className="greeting-eyebrow">{user ? "Welcome back" : "Browsing as guest"}</span>
            <span className="greeting-text">{user ? user.name || "FundsU creator" : "Discover campaigns"}</span>
          </div>
        </div>

        <div className="navbar-right">
          {user ? (
            <button className="navbar-cta" onClick={() => setActiveItem(SidebarPages.MY_CAMPAIGNS)}>
              <Plus size={17} /> <span>Start a campaign</span>
            </button>
          ) : (
            <>
              <span className="guest-chip">Guest</span>
              <button className="navbar-cta" onClick={() => setActiveItem(SidebarPages.WALLET)}>
                <Wallet size={17} /> <span>Connect wallet</span>
              </button>
            </>
          )}
          <button
            className="avatar-button"
            onClick={() => setActiveItem(SidebarPages.PROFILE)}
            aria-label={user ? "Open profile" : "Open profile and connect wallet"}
          >
            <CircularImage
              src={user?.profile_url?.toString() || userAvatarDefault}
              alt={user ? "User Avatar" : "Guest Avatar"}
              size={42}
            />
          </button>
        </div>
      </div>
    </nav>
  );
}
