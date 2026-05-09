export interface Agent {
  id: string;
  name: string;
  description: string;
  category: AgentCategory;
  pricePerCall: bigint;       // wei — ES2020 BigInt, safe
  priceDisplay: string;       // e.g. "0.001 ETH"
  owner: `0x${string}`;
  rating: number;             // 0–5
  totalCalls: number;
  isActive: boolean;
  tags: string[];
  createdAt: number;          // unix timestamp
}

export type AgentCategory =
  | 'analytics'
  | 'trading'
  | 'data'
  | 'automation'
  | 'security'
  | 'defi';

export interface Payment {
  id: string;
  agentId: string;
  agentName: string;
  from: `0x${string}`;
  to: `0x${string}`;
  amount: bigint;             // wei
  amountDisplay: string;
  txHash: `0x${string}`;
  status: 'pending' | 'confirmed' | 'failed';
  timestamp: number;
  blockNumber?: number;
}

export interface DashboardStats {
  totalSpent: string;
  totalCalls: number;
  activeAgents: number;
  successRate: number;
}

export interface AnalyticsPoint {
  date: string;
  spent: number;
  calls: number;
}
