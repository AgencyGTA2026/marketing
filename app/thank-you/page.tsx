import { PageHero } from "@/components/page-hero";
import Link from "next/link";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { ThankYouConversion } from "@/components/thank-you-conversion";
import { businessConfig } from "@/lib/data/business";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({ title: "Request Received | Bayline Digital", description: "Your inquiry was delivered to Bayline Digital.", path: "/thank-you", noIndex: true });
export default function ThankYouPage() { return <><ThankYouConversion /><Nav /><main>
    <PageHero scene="check">
      <p className="eyebrow">DELIVERY CONFIRMED</p>
      <h1>Thanks. Your details are in.</h1>
      <p>Bayline will review the context and follow up shortly, usually within one business day.</p>
      <div className="status-actions"><a className="primary-button" href={businessConfig.calendlyUrl}>Book a call now <span aria-hidden="true">↗</span></a><Link className="text-link" href="/">Back to home</Link></div>
    </PageHero>
  </main><Footer /></>; }
