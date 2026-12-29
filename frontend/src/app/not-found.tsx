import Link from "next/link";
import "../styles/wallet-profile.css";
import "../styles/feed.css";

export default function NotFound() {
  return (
    <div className="not-found">
      <h1>Page not found</h1>
      <p>This page does not exist on FundsU. Head back to Feeds to browse campaigns, or start one of your own.</p>
      <Link href="/?view=feeds" className="feed-cta-primary">Browse campaigns</Link>
    </div>
  );
}
