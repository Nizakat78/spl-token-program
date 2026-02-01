# SPL Token - Solana Token Minting Toolkit

A TypeScript-based toolkit for creating, minting, and managing SPL (Solana Program Library) fungible tokens on the Solana blockchain using the Metaplex UMI framework.

## Overview

This project provides ready-to-use scripts for:

- Generating Solana wallets
- Creating new SPL tokens with custom metadata (name, symbol, image, description)
- Minting a fixed supply of tokens
- Revoking mint and freeze authorities to make tokens immutable and decentralized

## Tech Stack

| Technology | Purpose |
|---|---|
| TypeScript | Primary language |
| Solana Web3.js | Blockchain interaction |
| Metaplex UMI | Token creation & metadata management |
| SPL Token | Token program integration |
| Pyth Network | Price oracle integration |

## Project Structure

```
spl-token/
├── wallet.ts              # Wallet generation utility (keypair + devnet airdrop)
├── mint.ts                # Penguin Pump (PPUMP) token minting script
├── mint-HFC.ts            # Help Fight Cancer (HFC) token minting script
├── mint1.ts               # Well Fit (Wft) token minting script
├── token.json             # Token metadata for Well Fit
├── token-metadata.json    # Token metadata for Help Fight Cancer
├── guideSecret.json       # Wallet keypair (DO NOT COMMIT)
├── package.json           # Dependencies
├── tsconfig.json          # TypeScript configuration
└── node_modules/          # Installed dependencies
```

## Dependencies

```json
{
  "@metaplex-foundation/mpl-candy-machine": "^6.1.0",
  "@metaplex-foundation/mpl-token-metadata": "^3.4.0",
  "@metaplex-foundation/umi": "^1.2.0",
  "@metaplex-foundation/umi-bundle-defaults": "^1.2.0",
  "@pythnetwork/hermes-client": "^2.0.0",
  "@pythnetwork/pyth-solana-receiver": "^0.12.0",
  "@solana/spl-token": "^0.4.13",
  "@solana/web3.js": "^1.98.4",
  "bs58": "^6.0.0"
}
```

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn
- A Solana wallet with SOL for transaction fees

### Installation

```bash
cd spl-token
npm install
```

### Generate a Wallet

```bash
npx ts-node wallet.ts
```

This will:
- Create a new Solana keypair
- Save the secret key to `guideSecret.json`
- Request a 1 SOL airdrop on devnet
- Print the public key and Solana Explorer link

### Mint a Token

```bash
# Mint Penguin Pump token
npx ts-node mint.ts

# Mint Help Fight Cancer token
npx ts-node mint-HFC.ts

# Mint Well Fit token
npx ts-node mint1.ts
```

Each minting script will:
1. Create a new SPL token with metadata
2. Mint 1 billion tokens (with 8 decimals)
3. Revoke mint authority (no more tokens can be created)
4. Revoke freeze authority (no accounts can be frozen)

## Token Details

| Token | Symbol | Supply | Decimals |
|---|---|---|---|
| Penguin Pump | PPUMP | 1,000,000,000 | 8 |
| Help Fight Cancer | HFC | 1,000,000,000 | 8 |
| Well Fit | Wft | 1,000,000,000 | 8 |

## How It Works

1. **UMI Instance** - Creates a Metaplex UMI connection to Solana RPC
2. **Keypair Loading** - Loads the wallet from `guideSecret.json`
3. **Token Creation** - Uses `createAndMint` to create the token mint, attach metadata, and mint the full supply
4. **Authority Revocation** - Calls `setAuthority` to permanently revoke both mint and freeze authorities, making the token fully decentralized

## Security Notes

- **Never commit `guideSecret.json`** - it contains your private key
- **Never commit API keys** - use environment variables instead
- Store sensitive data in `.env` files and add them to `.gitignore`
- Verify RPC endpoints before running on mainnet

## License

This project is for educational and development purposes.
