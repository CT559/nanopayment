import Link from 'next/link';
import { ArrowRight, Zap, Shield, BarChart3, Bot } from 'lucide-react';

const FEATURES = [
  { icon: Bot,      title: 'AI Agent Marketplace',  desc: 'Browse and use specialized AI agents for DeFi, analytics, security and more.' },
  { icon: Zap,      title: 'On-Chain Payments',      desc: 'Pay per call with ETH. Every transaction is transparent and verifiable on-chain.' },
  { icon: Shield,   title: 'Secure & Trustless',     desc: 'Smart contract escrow. No custodian. Your keys, your funds.' },
  { icon: BarChart3,title: 'Full Analytics',         desc: 'Track your spending, calls, and ROI across all agents in one dashboard.' },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-4 py-32">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/20 border border-brand-500/30 text-brand-400 text-sm mb-6">
            <Zap size={13} />
            Decentralized AI Agent Payments
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-br from-white to-gray-400 bg-clip-text text-transparent">
            Pay AI Agents<br />On-Chain
          </h1>
          <p className="text-lg text-gray-400 mb-10 max-w-xl mx-auto">
            The open marketplace for AI agents. Connect your wallet, pick an agent, and pay per call — transparent, trustless, on-chain.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/agents"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 text-white font-semibold transition-colors"
            >
              Browse Agents <ArrowRight size={16} />
            </Link>
            <Link
              href="/dashboard"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-dark-600 hover:bg-dark-500 text-white font-semibold border border-dark-400 transition-colors"
            >
              Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 pb-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {FEATURES.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="p-6 rounded-2xl bg-dark-700 border border-dark-500 hover:border-brand-500/50 transition-colors">
            <div className="w-10 h-10 rounded-lg bg-brand-500/20 flex items-center justify-center mb-4">
              <Icon size={18} className="text-brand-400" />
            </div>
            <h3 className="font-semibold mb-2">{title}</h3>
            <p className="text-sm text-gray-400">{desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
