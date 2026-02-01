
import {
  percentAmount,
  generateSigner,
  signerIdentity,
  createSignerFromKeypair,
} from "@metaplex-foundation/umi";
import {
  TokenStandard,
  createAndMint,
  mplTokenMetadata,
} from "@metaplex-foundation/mpl-token-metadata";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import {
  Connection,
  clusterApiUrl,
  Keypair as Web3Keypair,
  PublicKey,
} from "@solana/web3.js";
import { setAuthority, AuthorityType } from "@solana/spl-token";

import secret from "./guideSecret.json"; // <-- Must be an array of 64 numbers (Uint8Array format)

// --- Setup UMI (for minting & metadata)
const umi = createUmi("https://mainnet.helius-rpc.com/?api-key=f9f334c9-3ec8-4fc9-9adf-d0dac338a435");
// https://mainnet.helius-rpc.com/?api-key=f9f334c9-3ec8-4fc9-9adf-d0dac338a435

// Create signer from private key
const secretKey = new Uint8Array(secret);

// ✅ Metaplex signer (UMI)
const userWallet = umi.eddsa.createKeypairFromSecretKey(secretKey);
const userWalletSigner = createSignerFromKeypair(umi, userWallet);

// ✅ Solana signer (Web3.js) — used for authority changes
const web3Keypair = Web3Keypair.fromSecretKey(secretKey);

// --- Attach identity & token metadata plugin
umi.use(signerIdentity(userWalletSigner));
umi.use(mplTokenMetadata());

// --- Token metadata
const metadata = {
  name: "Well Fit",
  symbol: "Wft",
  uri: "https://raw.githubusercontent.com/khaneleven/token-1/refs/heads/main/token.json",
};



// --- Create new mint account
const mint = generateSigner(umi);
const amount = 1_000_000_000 * 10 ** 8; // 1 billion tokens with 8 decimals

(async () => {
  try {
    // Step 1: Mint the token
    await createAndMint(umi, {
      mint,
      authority: umi.identity,
      name: metadata.name,
      symbol: metadata.symbol,
      uri: metadata.uri,
      sellerFeeBasisPoints: percentAmount(0),
      decimals: 8,
      amount,
      tokenOwner: userWallet.publicKey,
      tokenStandard: TokenStandard.Fungible,
    }).sendAndConfirm(umi);

    console.log("✅ Token minted successfully at:", mint.publicKey.toString());

    // Step 2: Revoke mint & freeze authority using SPL-Token
   const connection = new Connection("https://mainnet.helius-rpc.com/?api-key=f9f334c9-3ec8-4fc9-9adf-d0dac338a435c:\Users\LAPTOP WORLD\Downloads\mint.tts", "confirmed");

    const revokeMintTx = await setAuthority(
      connection,
      web3Keypair,
      new PublicKey(mint.publicKey.toString()),
      web3Keypair.publicKey,
      AuthorityType.MintTokens,
      null
    );
    console.log("🛑 Mint authority revoked:", revokeMintTx);

    const revokeFreezeTx = await setAuthority(
      connection,
      web3Keypair,
      new PublicKey(mint.publicKey.toString()),
      web3Keypair.publicKey,
      AuthorityType.FreezeAccount,
      null
    );
    console.log("🧊 Freeze authority removed:", revokeFreezeTx);

    console.log("🎉 Token setup complete and locked!");
  } catch (err) {
    console.error("❌ Error:", err);
  }
})();





















// sample token creation script 


// import { percentAmount, generateSigner, signerIdentity, createSignerFromKeypair } from '@metaplex-foundation/umi'
// import { TokenStandard, createAndMint, mplTokenMetadata } from '@metaplex-foundation/mpl-token-metadata'
// import { createUmi } from '@metaplex-foundation/umi-bundle-defaults';
// import secret from './guideSecret.json';

// const umi = createUmi('https://api.devnet.solana.com'); 
// // Connect to Solana mainnet
// // https://mainnet.helius-rpc.com/?api-key=f9f334c9-3ec8-4fc9-9adf-d0dac338a435
// const userWallet = umi.eddsa.createKeypairFromSecretKey(new Uint8Array(secret));
// const userWalletSigner = createSignerFromKeypair(umi, userWallet);

// const metadata = {
//     name: "Test token 4",
//     symbol: "GDF",
//     uri: "https://raw.githubusercontent.com/khaneleven/logo/main/token.json",
// };


// const mint = generateSigner(umi);
// umi.use(signerIdentity(userWalletSigner));
// umi.use(mplTokenMetadata())

// createAndMint(umi, {
//     mint,
//     authority: umi.identity,
//     name: metadata.name,
//     symbol: metadata.symbol,
//     uri: metadata.uri,
//     sellerFeeBasisPoints: percentAmount(0),
//     decimals: 8,
//     amount: 1000000_00000000,
//     tokenOwner: userWallet.publicKey,
//     tokenStandard: TokenStandard.Fungible,
// }).sendAndConfirm(umi)
//     .then(() => {
//         console.log("Successfully minted 1 million tokens (", mint.publicKey, ")");
//     })
//     .catch((err) => {
//         console.error("Error minting tokens:", err);
//     });
