import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Wallet, CreditCard, Send, Receipt, Building2, Layers, Landmark, Store, Gift, Banknote, ArrowRight, CheckCircle2, Cpu, Coins, Network, BrainCircuit, Workflow } from "lucide-react";
import fintechHero from "@/assets/fintech-global-team.jpg";
import walletPhoto from "@/assets/merchant-counter-payment.jpg";
import globalPhoto from "@/assets/cross-border-people.jpg";
import walletMobile from "@/assets/product-digital-wallet.jpg";
import cardsPlatform from "@/assets/product-card-management.jpg";
import remittancePhoto from "@/assets/product-remittance-reference.jpg";
import branchlessBanking from "@/assets/product-branchless-banking.jpg";
import baasApi from "@/assets/product-baas-reference.jpg";
import expenseDashboard from "@/assets/product-expense-v2.jpg";
import loanManagement from "@/assets/product-loan-approved.jpg";
import merchantAcquiring from "@/assets/product-merchant-acquiring.jpg";
import loyaltyRewards from "@/assets/loyalty-rewards.jpg.asset.json";
import paymentGateway from "@/assets/payment-gateway.jpg.asset.json";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "15 Fintech Solutions | Payments, Cards & Lending — Mascons" },
      { name: "description", content: "Explore 15 launch-ready Mascons platforms: wallets, card management and processing, fiat and stablecoin remittance, BaaS, branchless banking, UPI switch, lending, AI business lending, merchant acquiring, payment gateway and orchestration, loyalty, and HRMS & expense management." },
      { name: "keywords", content: "fintech software development, white label digital wallet, card management platform, card issuing software, remittance software, cross border payments platform, branchless banking, banking as a service, BaaS, corporate expense management software, fintech platform provider, payment gateway development, loan origination system, loan management system, expense management software, merchant acquiring platform, digital wallet merchant acquiring, UPI merchant acquiring, QR payments, POS payment platform" },
      { property: "og:title", content: "15 Launch-Ready Fintech Platforms | Mascons" },
      { property: "og:description", content: "Payments, card processing, stablecoin remittance, banking and AI business lending — 15 customizable fintech platforms under your brand." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://mascons.in/services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "canonical", href: "https://mascons.in/services" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Fintech-as-a-Service by Mascons",
          provider: { "@type": "Organization", name: "Mascons", url: "https://mascons.in" },
          areaServed: "Worldwide",
          serviceType: ["Digital Wallet", "Card Management", "Remittance Platform", "HRMS & Expense Management", "Branchless Banking", "Banking as a Service", "Loan Origination & Management System", "Merchant Acquiring Platform", "Loyalty & Rewards Platform", "Payment Gateway", "Card Processor", "Stablecoin Remittance", "UPI Switch", "AI Business Lending", "Payment Orchestration"],
          description: "15 customizable fintech platforms for digital payments, merchant payments, cross-border transfers, card processing, banking and lending.",
        }),
      },
    ],
  }),
  component: ServicesPage,
});

const services = [
  {
    icon: Wallet,
    image: walletMobile,
    title: "Digital Wallet",
    desc: "Empower your customers with a seamless, secure digital wallet experience — P2P, bills, merchant payments, and loyalty — all under your brand.",
    features: [
      "Multi-currency wallet support",
      "Instant P2P transfers and QR-based payments",
      "PCI-DSS compliant infrastructure",
      "Full white-label customization",
      "Real-time transaction notifications & analytics",
    ],
  },
  {
    icon: CreditCard,
    image: cardsPlatform,
    title: "Card Management Solution",
    desc: "Simplify your payment processes. Issue, manage, and secure prepaid, debit, and credit card programs with a fully featured backend.",
    features: [
      "Virtual & physical card issuance",
      "Real-time spend controls and limits",
      "Tokenization & 3DS-2 secure authentication",
      "Loyalty and rewards program engine",
      "Network-agnostic (Visa, Mastercard)",
    ],
  },
  {
    icon: Send,
    image: remittancePhoto,
    title: "Remittance Platform",
    desc: "Effortlessly transfer money across borders. Compliant, fast, and built for diverse corridors worldwide.",
    features: [
      "Multi-corridor support globally",
      "FX rate aggregation and best-price routing",
      "Compliance frameworks built in",
      "Cash pickup, wallet, and bank account payouts",
      "Mobile-first sender experience",
    ],
  },
  {
    icon: Receipt,
    image: expenseDashboard,
    title: "HRMS & Expense Management",
    desc: "Manage people and corporate expenses effectively with real-time tracking and insights to optimize your financial operations.",
    features: [
      "Employee records, attendance and leave workflows",
      "Mobile receipt scanning with OCR",
      "Policy-based auto-approval workflows",
      "Real-time budget tracking by team or project",
      "QuickBooks, Xero, and SAP integrations",
      "Corporate card integration for full visibility",
    ],
  },
  {
    icon: Building2,
    image: branchlessBanking,
    title: "Branchless Banking Platform",
    desc: "Transform your banking experience — accessible and efficient banking services without physical branch overhead.",
    features: [
      "Agent banking network management",
      "Mobile-first account opening and KYC",
      "Core banking integration APIs",
      "Multi-lingual interface for diverse communities",
      "Real-time settlement and reporting",
    ],
  },
  {
    icon: Layers,
    image: baasApi,
    title: "Banking as a Service (BaaS)",
    desc: "Unlock seamless banking solutions. Embed banking, payments, and card capabilities into your own product.",
    features: [
      "Modular APIs for accounts, payments, and cards",
      "Sponsor bank network access",
      "KYC/KYB orchestration",
      "Compliance and reporting dashboards",
      "Sandbox-to-production parity",
    ],
  },
  {
    icon: Landmark,
    image: loanManagement,
    title: "Loan Origination & Management System",
    desc: "Digitize your entire lending lifecycle from application to disbursement and recovery. Built for banks, NBFCs, and fintech lenders with built-in compliance and credit decisioning.",
    features: [
      "End-to-end digital loan application journey",
      "AI-powered credit scoring and risk assessment",
      "Automated document verification and KYC",
      "Flexible repayment schedules and EMI management",
      "Collections, NPA tracking, and regulatory reporting",
    ],
  },
  {
    icon: Store,
    image: merchantAcquiring,
    title: "Merchant Acquiring Platform",
    desc: "Enable merchants to accept digital wallet and UPI-based payments effortlessly. A complete acquiring stack for in-store, online, and on-the-go commerce.",
    features: [
      "Digital wallet and UPI payment acceptance",
      "QR-based, POS, and e-commerce checkout flows",
      "Real-time settlement and transaction routing",
      "Merchant onboarding, KYC, and risk monitoring",
      "Unified dashboard for transactions, disputes, and payouts",
    ],
  },
  {
    icon: Gift,
    image: loyaltyRewards.url,
    title: "Loyalty & Rewards Platform",
    desc: "Build lasting customer relationships with a branded loyalty platform that connects everyday transactions to meaningful rewards and incentives.",
    features: [
      "Points-based earning and redemption journeys",
      "Personalized offers and cashback campaigns",
      "Tiered memberships and customer benefits",
      "Merchant and partner reward catalogs",
      "Real-time engagement and campaign insights",
    ],
  },
  {
    icon: Banknote,
    image: paymentGateway.url,
    title: "Payment Gateway",
    desc: "Bring payment methods together in one checkout experience, with secure routing and the visibility businesses need to manage transactions.",
    features: [
      "Cards, UPI, net banking and wallet acceptance",
      "Online checkout and payment APIs",
      "Transaction routing and payment status tracking",
      "Merchant settlement and reconciliation workflows",
      "Reporting and integration tools for payment operations",
    ],
  },
  {
    icon: Cpu,
    image: null,
    title: "Card Processor",
    desc: "Power the transaction lifecycle behind your card programs. Connect issuing, authorisation and settlement in a dedicated processing platform, alongside your card management solution.",
    features: [
      "Card issuing transaction processing",
      "Payment authorisation workflows",
      "Transaction settlement operations",
    ],
  },
  {
    icon: Coins,
    image: null,
    title: "Stablecoin Remittance",
    desc: "Connect fiat transfers with on-chain settlement for cross-border payments. Enable fiat-in and fiat-out journeys with 24/7 stablecoin settlement, subject to partner availability and local regulatory requirements.",
    features: [
      "Fiat-in and fiat-out payment journeys",
      "24/7 on-chain stablecoin settlement",
      "Cross-border transfers through supported corridors",
    ],
  },
  {
    icon: Network,
    image: null,
    title: "UPI Switch",
    desc: "Bring UPI switching into your bank or payment app. Support India-linked digital payment experiences with a dedicated switch for UPI transaction flows.",
    features: [
      "UPI transaction switching",
      "Integration for banks and payment applications",
      "Support for India-linked payment use cases",
    ],
  },
  {
    icon: BrainCircuit,
    image: null,
    title: "AI Business Lending",
    desc: "Support business lending decisions with AI-assisted scoring and multi-lender matching. Complement your loan origination platform with a focused capability for assessing businesses and connecting them with lenders.",
    features: [
      "AI-assisted business credit scoring",
      "Multi-lender matching",
      "Decision support for business lending teams",
    ],
  },
  {
    icon: Workflow,
    image: null,
    title: "Payment Orchestration",
    desc: "Connect multiple payment gateways through one API. Coordinate payment providers and smart routing in one orchestration layer, without treating each gateway as a separate integration.",
    features: [
      "One API connecting multiple payment gateways",
      "Smart transaction routing",
      "A unified layer for payment provider integrations",
    ],
  },
];

function ServicesPage() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero border-b border-border/50">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div
          className="absolute inset-0 opacity-25"
          style={{ backgroundImage: `url(${fintechHero})`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/70 to-background" />
        <div className="relative mx-auto max-w-7xl px-4 md:px-8 py-24 md:py-32">
          <p className="text-sm font-semibold text-accent uppercase tracking-widest">Solutions</p>
          <h1 className="mt-4 text-4xl md:text-6xl font-bold tracking-tight max-w-4xl leading-[1.05]">
            Launch financial products <span className="text-gradient-brand">under your brand.</span>
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed">
            Our fintech suite gives businesses, banks, NBFCs, and enterprises the ability to launch,
            manage, and scale financial products under their own brand — powered by Mascons' battle-tested
            infrastructure. Choose from 15 launch-ready, customizable platforms across payments,
            card processing, cross-border transfers, banking and lending.
          </p>
          <div className="mt-8 flex gap-4">
            <Button asChild variant="hero" size="lg"><Link to="/book-a-demo">Book a Demo</Link></Button>
            <Button asChild variant="glow" size="lg"><Link to="/contact">Contact Us</Link></Button>
          </div>
        </div>
      </section>

      {/* VISUAL STRIP */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 pt-16">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="relative overflow-hidden rounded-2xl glass-card aspect-[16/10] shadow-card">
            <img src={walletPhoto} alt="Customer using a mobile wallet and payment card" className="absolute inset-0 h-full w-full object-cover" loading="lazy" width={1408} height={912} />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <p className="text-xs font-semibold text-accent uppercase tracking-widest">Wallet & Cards</p>
              <h3 className="mt-1 text-xl font-bold">Your brand, in every customer's pocket</h3>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-2xl glass-card aspect-[16/10] shadow-card">
            <img src={globalPhoto} alt="Global payments team reviewing international transaction corridors" className="absolute inset-0 h-full w-full object-cover" loading="lazy" width={1408} height={912} />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <p className="text-xs font-semibold text-accent uppercase tracking-widest">Global Rails</p>
              <h3 className="mt-1 text-xl font-bold">Cross-border payments, ready to launch</h3>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-4 md:px-8 py-12">
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 items-start">
          {services.map((s, i) => (
            <article key={s.title} className="glass-card rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all flex flex-col min-w-0">
              <div className="relative h-36 overflow-hidden bg-gradient-hero">
                {s.image ? (
                  <img src={s.image} alt={`${s.title} — Mascons fintech platform`} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 hover:scale-105" loading="lazy" width={1280} height={800} />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                    <div className="absolute inset-0 grid-bg opacity-30" />
                    <div className="rounded-full border border-accent/20 bg-accent/5 p-4">
                      <s.icon className="h-12 w-12 text-accent" strokeWidth={1} />
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  <div className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gradient-brand">
                    <s.icon className="h-4 w-4 text-brand-foreground" />
                  </div>
                  <span className="text-xs text-muted-foreground font-mono">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h2 className="text-lg font-bold leading-snug text-foreground mb-2">{s.title}</h2>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                <details className="group mt-4 border-t border-border/50 pt-3">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-sm font-medium text-accent [&::-webkit-details-marker]:hidden">
                    <span>View features</span>
                    <span className="text-lg leading-none group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                  </summary>
                <ul className="mt-3 space-y-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 shrink-0" />
                      <span className="text-foreground/85">{f}</span>
                    </li>
                  ))}
                </ul>
                </details>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-4xl px-4 md:px-8 py-24 text-center">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
          See it live on <span className="text-gradient-brand">your data.</span>
        </h2>
        <p className="mt-5 text-lg text-muted-foreground">
          A 45-minute demo with real products, real data, and real ROI conversations.
        </p>
        <Button asChild variant="hero" size="xl" className="mt-10">
          <Link to="/book-a-demo">Book a Demo <ArrowRight className="ml-1 h-4 w-4" /></Link>
        </Button>
      </section>
    </div>
  );
}
