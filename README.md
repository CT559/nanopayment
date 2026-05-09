# Multi-Agent Pay

Decentralized AI Agent Marketplace with on-chain payments built on Next.js 14, wagmi v2, RainbowKit v2.

## Features
- 🤖 Agent Marketplace — browse, search, and filter AI agents
- 💸 On-chain Payments — pay per call with ETH via MetaMask / WalletConnect
- 📊 Dashboard — stats, active agents, recent payments
- 📜 History — full payment history with tx links to Etherscan
- 📈 Analytics — spending trends, call volume, category breakdown

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Environment variables
```bash
cp .env.example .env.local
```
Get a free WalletConnect Project ID at https://cloud.walletconnect.com and fill in:
```
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

### 3. Run locally
```bash
npm run dev
```

### 4. Deploy to Vercel
```bash
# Push to GitHub, then import on vercel.com
# Add NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID in Vercel environment variables
```

## Tech Stack
- **Next.js 14** (App Router)
- **TypeScript** (target ES2020 — BigInt support)
- **wagmi v2** + **viem v2**
- **RainbowKit v2**
- **TanStack Query v5**
- **Recharts** — analytics charts
- **Tailwind CSS**

## Bug Fixes Applied
- `tsconfig.json` → `target: ES2020` (fixes BigInt literal errors)
- `next.config.js` → webpack alias for `@react-native-async-storage` (fixes MetaMask SDK build error)
- `src/lib/asyncStorageShim.js` → localStorage shim for web environment
