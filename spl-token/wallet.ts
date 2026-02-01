import { Keypair, LAMPORTS_PER_SOL, Connection } from "@solana/web3.js";
import * as fs from 'fs';
import bs58 from 'bs58';

// STEP 1 - Connect to Solana Devnet
const endpoint = 'https://api.devnet.solana.com';
const solanaConnection = new Connection(endpoint, "confirmed");

// STEP 2 - Generate a New Solana Wallet
const keypair = Keypair.generate();
console.log(`✅ Generated new KeyPair`);
console.log(`Public Key: ${keypair.publicKey.toBase58()}`);

// STEP 3 - Convert Private key to Base58
const privateKey = bs58.encode(keypair.secretKey);
console.log(`Private Key (Base58): ${privateKey}`);

// STEP 4 - Write Wallet Secret Key to a .JSON
const secret_array = Array.from(keypair.secretKey); // Convert to number array
const secret = JSON.stringify(secret_array); // Convert to JSON string

fs.writeFile('guideSecret.json', secret, 'utf8', function (err) {
    if (err) throw err;
    console.log('✅ Wrote secret key to guideSecret.json');
});

// STEP 5 - Airdrop 1 SOL to new wallet
(async () => {
    try {
        const airdropSignature = await solanaConnection.requestAirdrop(
            keypair.publicKey,
            LAMPORTS_PER_SOL
        );
        console.log(`✅ Airdrop Transaction Id: ${airdropSignature}`);
        console.log(`🌐 Explorer URL: https://explorer.solana.com/tx/${airdropSignature}?cluster=devnet`);
    } catch (err) {
        console.error("❌ Airdrop failed:", err);
    }
})();
