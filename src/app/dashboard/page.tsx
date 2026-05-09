'use client';

import { useAccount } from 'wagmi';
import { Wallet, Zap, Bot, TrendingUp, AlertCircle } from 'lucide-react';
import { MOCK_PAYMENTS, MOCK_AGENTS } from '@/lib/mockData';
import { shortenAddress, timeAgo } from '@/lib/utils';
import { cn } from '@/lib/utils';

const STATUS_STYLE: Record<string, string> = {
  confirmed: 'text-green-400 bg-green-400/10',
  pending:   'text-yellow-400 bg-yellow-400/10',
  failed:    'text-red-400   bg-red-400/10',
};

export default function DashboardPage() {
  const { address, isConnected } = useAccount();

  const confirmedPayments = MOCK_PAYMENTS.filter((p) => p.status === 'confirmed');
  const totalSpentWei = confirmedPayments.reduce((acc, p) => acc + p.amount, BigInt(0));
  const totalSpentEth = (Number(totalSpentWei) / 1e18).toFixed(4);

  const STATS = [
    { label: 'Total Spent',    value: `${totalSpentEth} ETH`, icon: Wallet,    color: 'text-brand-400' },
    { label: 'Total Calls',    value: MOCK_PAYMENTS.length,   icon: Zap,       color: 'text-yellow-400' },
    { label: 'Agents Used',    value: new Set(MOCK_PAYMENTS.map((p) => p.agentId)).size, icon: Bot, color: 'text-green-400' },
    { label: 'Success Rate',   value: `${Math.round((confirmedPayments.length / MOCK_PAYMENTS.length) * 100)}%`, icon: TrendingUp, color: 'text-purple-400' },
  ];

  if (!isConnected) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-4">
        <AlertCircle size={48} className="text-gray-600" />
        <h2 className="text-2xl font-bold">Connect Your Wallet</h2>
        <p className="text-gray-400 max-w-sm">Connect your wallet to view your dashboard, payment history, and active agents.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-1">Dashboard</h1>
        <p className="text-gray-400 text-sm font-mono">{address && shortenAddress(address, 6)}</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {STATS.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="p-5 rounded-2xl bg-dark-700 border border-dark-500">
            <div className={cn('mb-3', color)}>
              <Icon size={20} />
            </div>
            <div className="text-2xl font-bold mb-1">{value}</div>
            <div className="text-sm text-gray-500">{label}</div>
          </div>
        ))}
      </div>

      {/* Recent payments */}
      <div className="rounded-2xl bg-dark-700 border border-dark-500 overflow-hidden">
        <div className="px-5 py-4 border-b border-dark-500">
          <h2 className="font-semibold">Recent Payments</h2>
        </div>
        <div className="divide-y divide-dark-500">
          {MOCK_PAYMENTS.slice(0, 5).map((payment) => (
            <div key={payment.id} className="flex items-center justify-between px-5 py-4 hover:bg-dark-600 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-500/20 flex items-center justify-center">
                  <Bot size={14} className="text-brand-400" />
                </div>
                <div>
                  <div className="text-sm font-medium">{payment.agentName}</div>
                  <div className="text-xs text-gray-500 font-mono">{shortenAddress(payment.txHash)}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium capitalize', STATUS_STYLE[payment.status])}>
                  {payment.status}
                </span>
                <div className="text-right">
                  <div className="text-sm font-semibold">{payment.amountDisplay}</div>
                  <div className="text-xs text-gray-500">{timeAgo(payment.timestamp)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
