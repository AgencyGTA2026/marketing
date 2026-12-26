import { PageHero } from "@/components/page-hero";
import Link from "next/link";
import { MarketingPage } from "@/components/marketing-page";
export default function NotFound() { return <MarketingPage>
    <PageHero scene="logo">
      <p className="eyebrow">404 · PAGE NOT FOUND</p>
      <h1>This page is no longer here.</h1>
      <p>The address may be incorrect or the page may have moved.</p>
      <div className="status-actions"><Link className="primary-button" href="/">Return home <span aria-hidden="true">↗</span></Link><Link className="text-link" href="/contact">Contact Bayline</Link></div>
    </PageHero>
  </MarketingPage>; }
