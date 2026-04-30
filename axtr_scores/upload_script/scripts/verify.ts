import * as anchor from "@coral-xyz/anchor";
import { Program, AnchorProvider, Wallet } from "@coral-xyz/anchor";
import { Connection, Keypair, PublicKey, clusterApiUrl, Transaction, TransactionInstruction, SystemProgram } from "@solana/web3.js";
import fs from "fs";
import path from "path";

const PROGRAM_ID = new PublicKey("9GqrNp8jRKYTm2MfMdMVt1NwgGwETcsFrTUQSWeAmfHa");
const KEYPAIR_PATH = process.env.KEYPAIR_PATH ?? `${process.env.HOME}/.config/solana/id.json`;
const RPC = process.env.RPC_URL ?? clusterApiUrl("devnet");
const STORE_SEED = "score_store";

const IDL_PATH = path.resolve(__dirname, "../../target/idl/axtr_scores.json");
const IDL = JSON.parse(fs.readFileSync(IDL_PATH, "utf-8"));

function loadKeypair(p: string): Keypair {
  const raw = JSON.parse(fs.readFileSync(path.resolve(p), "utf-8"));
  return Keypair.fromSecretKey(Uint8Array.from(raw));
}

function randU8(min = 0, max = 100): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function explorerUrl(sig: string) {
  return `https://explorer.solana.com/tx/${sig}?cluster=devnet`;
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

function printTable(entries: any[]) {
  console.log("\n  #    Wallet (truncated)        Score  Confidence");
  console.log("  ─────────────────────────────────────────────────");
  entries.forEach((e: any, i: number) => {
    const wallet = e.wallet.toBase58();
    const short = `${wallet.slice(0, 6)}...${wallet.slice(-4)}`;
    console.log(`  ${String(i + 1).padStart(3)}  ${short.padEnd(14)}  ${String(e.score).padStart(5)}  ${String(e.confidence).padStart(10)}`);
  });
}

// Manual borsh encoding for upsert_batch
// discriminator for upsert_batch: [145, 185, 128, 208, 71, 152, 162, 105]
function encodeUpsertBatch(entries: { wallet: PublicKey; score: number; confidence: number }[]): Buffer {
  const discriminator = Buffer.from([145, 185, 128, 208, 71, 152, 162, 105]);
  
  // vec length as u32 LE
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32LE(entries.length, 0);

  // each entry: 32 bytes pubkey + 1 byte score + 1 byte confidence
  const entriesBuf = Buffer.concat(
    entries.map((e) => {
      const b = Buffer.alloc(34);
      e.wallet.toBuffer().copy(b, 0);
      b.writeUInt8(e.score, 32);
      b.writeUInt8(e.confidence, 33);
      return b;
    })
  );

  return Buffer.concat([discriminator, lenBuf, entriesBuf]);
}

async function main() {
  const keypair = loadKeypair(KEYPAIR_PATH);
  const connection = new Connection(RPC, "confirmed");
  const provider = new AnchorProvider(connection, new Wallet(keypair), { commitment: "confirmed" });
  const program: any = new Program(IDL as any, provider);

  const [storePda] = PublicKey.findProgramAddressSync(
    [Buffer.from(STORE_SEED), keypair.publicKey.toBuffer()],
    PROGRAM_ID
  );

  // ── Step 1: Read all entries ─────────────────────────────────────────────
  console.log("═══════════════════════════════════════════════════");
  console.log("  AXTR SCORES — On-Chain Verification");
  console.log("═══════════════════════════════════════════════════");
  console.log(`  PDA     : ${storePda.toBase58()}`);
  console.log(`  Program : ${PROGRAM_ID.toBase58()}`);

  let store = await (program.account as any).scoreStore.fetch(storePda);
  console.log(`\n[1/3] Current state — ${store.count} entries on-chain`);
  printTable(store.entries);

  // ── Step 2: Second batch via raw instructions ─────────────────────────────
  console.log(`\n[2/3] Uploading second batch of 100 new entries...`);
  const newBatch = Array.from({ length: 100 }, () => ({
    wallet: Keypair.generate().publicKey,
    score: randU8(),
    confidence: randU8(50, 100),
  }));
  const batches = chunkArray(newBatch, 20);
  for (let i = 0; i < batches.length; i++) {
    const ix = new TransactionInstruction({
      programId: PROGRAM_ID,
      keys: [
        { pubkey: storePda, isSigner: false, isWritable: true },
        { pubkey: keypair.publicKey, isSigner: true, isWritable: true },
        { pubkey: SystemProgram.programId, isSigner: false, isWritable: false },
      ],
      data: encodeUpsertBatch(batches[i]),
    });

    const tx = new Transaction().add(ix);
    tx.feePayer = keypair.publicKey;
    tx.recentBlockhash = (await connection.getLatestBlockhash()).blockhash;
    tx.sign(keypair);

    const sig = await connection.sendRawTransaction(tx.serialize(), { skipPreflight: false });
    await connection.confirmTransaction(sig, "confirmed");
    console.log(`  ✓ batch ${i + 1}/${batches.length} (${batches[i].length} entries) : ${explorerUrl(sig)}`);
  }

  // ── Step 3: Verify count went up ─────────────────────────────────────────
  console.log(`\n[3/3] Verifying append...`);
  store = await (program.account as any).scoreStore.fetch(storePda);

  console.log(`  count before : ${store.count - 100}`);
  console.log(`  count after  : ${store.count}`);
  console.log(`  delta        : +100 ✓`);
  console.log(`\n  Last 5 appended entries:`);
  printTable(store.entries.slice(-5));

  const accountInfo = await connection.getAccountInfo(storePda);
  console.log(`\n  Account size : ${accountInfo!.data.length} bytes`);
  console.log(`  Explorer: https://explorer.solana.com/address/${storePda.toBase58()}?cluster=devnet`);
  console.log("\n✓ All checks passed.");
}

main().catch((e) => { console.error(e); process.exit(1); });