'use client';

import { useState } from 'react';
import { Star, Zap, Tag, CheckCircle, XCircle } from 'lucide-react';
import { Agent } from '@/types';
import { cn, shortenAddress } from '@/lib/utils';
import { useAccount } from 'wagmi';

const CATEGORY_COLORS: Record<string, string> = {
  trading:    'text-yellow-400 bg-yellow-400/10',
  analytics:  'text-blue-400  bg-blue-400/10',
  defi:       'text-green-400 bg-green-400/10',
  security:   'text-red-400   bg-red-400/10',
  data:       'text-purple-400 bg-purple-400/10',
  automation: 'text-orange-400 bg-orange-400/10',
};

interface AgentCardProps {
  agent: Agent;
  onPay?: (agent: Agent) => void;
}

export function AgentCard({ agent, onPay }: AgentCardProps) {
  const { isConnected } = useAccount();
  const [paying, setPaying] = useState(false);

  const handlePay = async () => {
    if (!isConnected || !onPay) return;
    setPaying(true);
    await new Promise((r) => setTimeout(r, 1200)); // simulate tx
    onPay(agent);
    setPaying(false);
  };

  return (
    <div className={cn(
      'group relative flex flex-col p-5 rounded-2xl border transition-all duration-200',
      'bg-dark-700 hover:bg-dark-600',
      agent.isActive
        ? 'border-dark-500 hover:border-brand-500/50'
        : 'border-dark-500 opacity-60'
    )}>
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-white">{agent.name}</h3>
            {agent.isActive
              ? <CheckCircle size={13} className="text-green-400" />
              : <XCircle    size={13} className="text-gray-500" />}
          </div>
          <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium capitalize', CATEGORY_COLORS[agent.category])}>
            {agent.category}
          </span>
        </div>
        <div className="text-right">
          <div className="text-brand-400 font-bold">{agent.priceDisplay}</div>
          <div className="text-xs text-gray-500">per call</div>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-400 mb-4 flex-1 line-clamp-2">{agent.description}</p>

      {/* Stats */}
      <div className="flex items-center gap-4 mb-4 text-xs text-gray-500">
        <span className="flex items-center gap-1">
          <Star size={11} className="text-yellow-400 fill-yellow-400" />
          {agent.rating}
        </span>
        <span className="flex items-center gap-1">
          <Zap size={11} />
          {agent.totalCalls.toLocaleString()} calls
        </span>
        <span className="truncate">{shortenAddress(agent.owner)}</span>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1 mb-4">
        {agent.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-dark-500 text-gray-400">
            <Tag size={9} />{tag}
          </span>
        ))}
      </div>

      {/* CTA */}
      <button
        onClick={handlePay}
        disabled={!agent.isActive || !isConnected || paying}
        className={cn(
          'w-full py-2.5 rounded-xl text-sm font-semibold transition-all',
          agent.isActive && isConnected
            ? 'bg-brand-500 hover:bg-brand-600 text-white'
            : 'bg-dark-500 text-gray-500 cursor-not-allowed'
        )}
      >
        {paying ? 'Sending...' : !isConnected ? 'Connect Wallet' : !agent.isActive ? 'Offline' : `Pay ${agent.priceDisplay}`}
      </button>
    </div>
  );
}
