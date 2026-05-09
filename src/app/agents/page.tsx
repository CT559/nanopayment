'use client';

import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { AgentCard } from '@/components/agents/AgentCard';
import { MOCK_AGENTS } from '@/lib/mockData';
import { Agent, AgentCategory } from '@/types';

const CATEGORIES: { value: string; label: string }[] = [
  { value: 'all',        label: 'All' },
  { value: 'trading',    label: 'Trading' },
  { value: 'analytics',  label: 'Analytics' },
  { value: 'defi',       label: 'DeFi' },
  { value: 'security',   label: 'Security' },
  { value: 'data',       label: 'Data' },
  { value: 'automation', label: 'Automation' },
];

export default function AgentsPage() {
  const [search, setSearch]     = useState('');
  const [category, setCategory] = useState('all');
  const [toast, setToast]       = useState<string | null>(null);

  const filtered = MOCK_AGENTS.filter((a) => {
    const matchSearch   = a.name.toLowerCase().includes(search.toLowerCase()) ||
                          a.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === 'all' || a.category === category;
    return matchSearch && matchCategory;
  });

  const handlePay = (agent: Agent) => {
    setToast(`Payment sent to ${agent.name}!`);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">AI Agent Marketplace</h1>
        <p className="text-gray-400">Browse and use specialized AI agents with on-chain payments.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search agents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-dark-700 border border-dark-500 text-white placeholder-gray-500 focus:outline-none focus:border-brand-500 text-sm"
          />
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <Filter size={14} className="text-gray-500 shrink-0" />
          {CATEGORIES.map(({ value, label }) => (
            <button
              key={value}
              onClick={() => setCategory(value)}
              className={`shrink-0 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                category === value
                  ? 'bg-brand-500 text-white'
                  : 'bg-dark-700 text-gray-400 hover:text-white border border-dark-500'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <p className="text-sm text-gray-500 mb-4">{filtered.length} agents found</p>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((agent) => (
          <AgentCard key={agent.id} agent={agent} onPay={handlePay} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-gray-500">No agents match your search.</div>
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-3 rounded-xl shadow-lg text-sm font-medium animate-pulse">
          ✅ {toast}
        </div>
      )}
    </div>
  );
}
