import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Wallet, CreditCard, Send, Receipt, Building2, Layers, Landmark, Store, Gift, Banknote, ArrowRight, CheckCircle2, Cpu, Coins, Network, BrainCircuit, Workflow } from "lucide-react";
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

const capabilities = [
  {
    id: "digital-payments", title: "Digital payments", icon: Wallet, image: walletMobile,
    outcome: "Make everyday money movement simple.",
    description: "Branded wallets, accessible banking and rewards that keep customers connected.",
    products: [
      { title: "Digital Wallet", summary: "Multi-currency wallets for transfers, QR and bill payments." },
      { title: "UPI Switch", summary: "UPI transaction switching for banks and payment apps." },
      { title: "Branchless Banking Platform", summary: "Agent networks and mobile-first banking without branches." },
      { title: "Loyalty & Rewards Platform", summary: "Points, cashback and memberships that reward engagement." },
    ],
  },
  {
    id: "merchant-payments", title: "Merchant payments", icon: Store, image: merchantAcquiring,
    outcome: "Help businesses accept more ways to pay.",
    description: "From in-store acceptance to online checkout and multi-provider routing.",
    products: [
      { title: "Merchant Acquiring Platform", summary: "QR, POS and online payment acceptance for merchants." },
      { title: "Payment Gateway", summary: "One checkout for cards, wallets and local payment methods." },
      { title: "Payment Orchestration", summary: "Connect multiple gateways through one API with smart routing." },
    ],
  },
  {
    id: "cross-border", title: "Cross-border", icon: Send, image: remittancePhoto,
    outcome: "Move money across markets.",
    description: "Fiat and stablecoin payment journeys for international transfers.",
    products: [
      { title: "Remittance Platform", summary: "Multi-corridor transfers with FX routing and flexible payouts." },
      { title: "Stablecoin Remittance", summary: "Fiat-in and fiat-out journeys with on-chain settlement." },
    ],
  },
  {
    id: "card-processing", title: "Card processing", icon: CreditCard, image: cardsPlatform,
    outcome: "Build and run your own card programs.",
    description: "Card issuance and controls, connected to the transaction processing lifecycle.",
    products: [
      { title: "Card Management Solution", summary: "Issue and manage prepaid, debit and credit card programs." },
      { title: "Card Processor", summary: "Issuing transaction processing, authorisation and settlement." },
    ],
  },
  {
    id: "banking-lending", title: "Banking & lending", icon: Landmark, image: baasApi,
    outcome: "Embed banking. Simplify lending and operations.",
    description: "Banking APIs, digital lending and tools for people and business expenses.",
    products: [
      { title: "Banking as a Service (BaaS)", summary: "Modular APIs for accounts, payments and card capabilities." },
      { title: "Loan Origination & Management System", summary: "Manage lending from application to disbursement and recovery." },
      { title: "AI Business Lending", summary: "AI-assisted business credit scoring and multi-lender matching." },
      { title: "HRMS & Expense Management", summary: "Employee workflows, receipt capture and expense approvals." },
    ],
  },
];

function ServicesPage() {
  return (
    <div>
      <section className="border-b border-border/50 bg-gradient-hero">
        <div className="mx-auto max-w-7xl px-4 md:px-8 pt-14 pb-10 md:pt-20 md:pb-12">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-widest text-accent">
            <span>Our solutions</span>
            <span className="h-1 w-1 rounded-full bg-muted-foreground" aria-hidden="true" />
            <span className="text-muted-foreground">15 launch-ready platforms</span>
          </div>
          <div className="mt-5 grid lg:grid-cols-[1.2fr_1fr] gap-6 lg:gap-14 items-end">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] max-w-3xl">
              Your financial products.<br /><span className="text-gradient-brand">Our technology.</span>
            </h1>
            <div>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl">
                Accept payments, move money, issue cards or launch a lending business.
                Choose the capabilities you need — delivered under your brand.
              </p>
              <Button asChild variant="hero" className="mt-5"><Link to="/book-a-demo">Find your solution <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
            </div>
          </div>
          <nav aria-label="Solution categories" className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
            {capabilities.map((group) => (
              <Link key={group.id} to="/services" hash={group.id} className="flex items-center gap-2 rounded-lg border border-border bg-surface/50 p-3 text-sm font-medium hover:border-accent/40 hover:bg-surface-elevated transition-colors">
                <group.icon className="h-4 w-4 shrink-0 text-accent" />
                <span>{group.title}</span>
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 md:px-8 py-10 md:py-14 space-y-6">
        {capabilities.map((group, i) => (
          <section key={group.id} id={group.id} aria-labelledby={`${group.id}-title`} className="scroll-mt-24 grid md:grid-cols-[0.85fr_1.6fr] overflow-hidden rounded-2xl border border-border bg-card">
            <div className="relative p-6 md:p-7 border-b md:border-b-0 md:border-r border-border bg-surface/40">
              <div className="flex items-center justify-between mb-4">
                <group.icon className="h-5 w-5 text-accent" />
                <span className="text-xs font-mono text-muted-foreground">0{i + 1} / 05</span>
              </div>
              <h2 id={`${group.id}-title`} className="text-2xl font-bold tracking-tight">{group.title}</h2>
              <p className="mt-2 text-sm font-medium text-foreground/85">{group.outcome}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{group.description}</p>
              <img src={group.image} alt={`${group.title} in practice`} width={1280} height={800} loading="lazy" className="mt-5 h-28 md:h-32 w-full rounded-lg object-cover" />
            </div>
            <div className="px-5 md:px-7 py-2 divide-y divide-border">
              {group.products.map((product) => {
                const service = services.find((item) => item.title === product.title);
                if (!service) return null;
                return (
                  <details key={service.title} className="group py-4">
                    <summary className="flex cursor-pointer list-none items-start gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-ring focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
                      <div className="min-w-0 flex-1">
                        <h3 className="text-base font-semibold leading-snug group-open:text-accent">{service.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{product.summary}</p>
                      </div>
                      <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border text-accent group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                    </summary>
                    <div className="mt-4 border-l-2 border-accent/30 pl-4">
                      <p className="text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
                      <ul className="mt-3 space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2 text-sm text-foreground/85">
                            <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-accent" /><span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Link to="/book-a-demo" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent">Discuss this solution <ArrowRight className="h-4 w-4" /></Link>
                    </div>
                  </details>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <section className="mx-auto max-w-7xl px-4 md:px-8 pb-8">
        <div className="rounded-2xl border border-accent/20 bg-gradient-hero p-7 md:p-10 grid md:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">Built around your business</p>
            <h2 className="mt-3 text-2xl md:text-3xl font-bold">Not sure which platform fits?</h2>
            <p className="mt-3 text-muted-foreground max-w-2xl">Tell us what you want to launch. We’ll help you choose a ready platform or discuss a custom fintech build.</p>
          </div>
          <Button asChild variant="hero" size="lg"><Link to="/book-a-demo">Book a Demo <ArrowRight className="ml-1 h-4 w-4" /></Link></Button>
        </div>
      </section>
    </div>
  );
}
