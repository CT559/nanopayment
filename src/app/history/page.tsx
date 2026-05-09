'use client';

import { useState } from 'react';
import { ExternalLink, Copy, CheckCheck } from 'lucide-react';
import { MOCK_PAYMENTS } from '@/lib/mockData';
import { shortenAddress, formatDate } from '@/lib/utils';
import { cn } from '@/lib/utils';

const STATUS_STYLE: Record<string, string> = {
  confirmed: 'text-green-400 bg-green-400/10 border-green-400/20',
  pending:   'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
  failed:    'text-red-400   bg-red-400/10   border-red-400/20',
};

export default function HistoryPage() {
  const [copied, setCopied] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'confirmed' | 'pending' | 'failed'>('all');

  const filtered = filter === 'all' ? MOCK_PAYMENTS : MOCK_PAYMENTS.filter((p) => p.status === filter);

  const copy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(text);
    setTimeout(() => setCopied(null), 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Payment History</h1>
        <p className="text-gray-400">All on-chain payments for agent calls.</p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6">
        {(['all', 'confirmed', 'pending', 'failed'] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={cn(
              'px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors',
              filter === s ? 'bg-brand-500 text-white' : 'bg-dark-700 text-gray-400 hover:text-white border border-dark-500'
            )}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-dark-700 border border-dark-500 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-dark-500 text-left text-gray-500 text-xs uppercase tracking-wider">
                <th className="px-5 py-4">Agent</th>
                <th className="px-5 py-4">Amount</th>
                <th className="px-5 py-4">Tx Hash</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Block</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-dark-500">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-dark-600 transition-colors">
                  <td className="px-5 py-4 font-medium">{p.agentName}</td>
                  <td className="px-5 py-4 text-brand-400 font-semibold">{p.amountDisplay}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 font-mono text-gray-400">
                      {shortenAddress(p.txHash)}
                      <button onClick={() => copy(p.txHash)} className="hover:text-white transition-colors">
                        {copied === p.txHash ? <CheckCheck size={12} className="text-green-400" /> : <Copy size={12} />}
                      </button>
                      <a
                        href={`https://etherscan.io/tx/${p.txHash}`}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-white"
                      >
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className={cn('px-2 py-0.5 rounded-full text-xs font-medium border capitalize', STATUS_STYLE[p.status])}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-gray-400 whitespace-nowrap">{formatDate(p.timestamp)}</td>
                  <td className="px-5 py-4 text-gray-500 font-mono">{p.blockNumber ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-500">No payments found.</div>
        )}
      </div>
    </div>
  );
}
