# AXTR Scores — On-Chain Wallet Trust Score Store

Solana smart contract (Anchor/Rust) deployed on **devnet**. Stores wallet trust scores in a single PDA account. Authority-gated batch writes. Supports up to 10,000 entries with pay-as-you-go realloc.

---

## Program Info

| Field | Value |
|-------|-------|
| Program ID | `9GqrNp8jRKYTm2MfMdMVt1NwgGwETcsFrTUQSWeAmfHa` |
| PDA Address | `AYgUBAzgH9Qhz7Z674LUq8BvoZZ2iSKF7t2nGzX4jF14` |
| Authority | `Ax9n8rCEJGQTeGAnG7QVwPuRyDMH6XgwDYBMdyB5gibi` |
| Network | Solana Devnet |
| Framework | Anchor 0.30.0 |
| Entries On-Chain | **400** (contract cap: 10,000) |
| Final Account Size | 16,368 bytes |

---

## Explorer Links

| Action | Link |
|--------|------|
| PDA Account | [AYgUBAz...](https://explorer.solana.com/address/AYgUBAzgH9Qhz7Z674LUq8BvoZZ2iSKF7t2nGzX4jF14?cluster=devnet) |
| Initialize | [3cZp2cQ...](https://explorer.solana.com/tx/3cZp2cQepzuoxFQ9TGSYaV9jhtp5836tEcEM924jbjHfB8ZT9Tyjncp7gHfKu8ndMtHX1CUi39wGdwxe62UVNZyo?cluster=devnet) |
| Upload batch 1 | [2FPFXy6...](https://explorer.solana.com/tx/2FPFXy6WzJxtP5qytxw2jaERAsm8NpUVg8YMZ4wJvucHv42Nu3FLsKdA3TAgoVGcFucmt3KL8n7XXe6v4bHYkmPs?cluster=devnet) |
| Upload batch 2 | [5xnuoCG...](https://explorer.solana.com/tx/5xnuoCGNaDgZoyyZd6JY2dMLzX1wE1W7C6a3iKmwkPA9ZuYJMF91uqtgWppBem4hGWv48GG2WZznzKTL1YUE4rrU?cluster=devnet) |
| Upload batch 3 | [3S9PMzn...](https://explorer.solana.com/tx/3S9PMzn4ShvhcT1hJG1pAduQ4kqtUWYfy5bHdtJT1L6mvxT8uq95guLr1xzUnaNcWauppKi961hygmB1cMApLAb4?cluster=devnet) |
| Upload batch 4 | [4t7aazG...](https://explorer.solana.com/tx/4t7aazGs6j89SaryTYEa7jKkxdhtBJJQdqo4kPR5JeXg6hFmpnxdZUW9gJFJ9i3dirUggXooTEMykheTwK1a9QcM?cluster=devnet) |
| Upload batch 5 | [2QDqrqY...](https://explorer.solana.com/tx/2QDqrqYkkNZ5nTqKN7mEd3ir6A345LSDabqVaEUUHXLif3EbNgw4Mpk4V9JFkz6we1iTbVWmzwJYKkLzE2PwDwxw?cluster=devnet) |
| Verify batch 1 | [58XRo57...](https://explorer.solana.com/tx/58XRo57dU9wPoX7V4W8DvVZA3gBRbsuJ47MJ2oDczbKVFMdnu243os9LrAQvDZRHaTam7RWTgcqAzhW7phXv5pvx?cluster=devnet) |
| Verify batch 2 | [3v3x1v2...](https://explorer.solana.com/tx/3v3x1v2fwqEGzip7TjeA5GwAZ3ZoQBEawzwj4BbasKYdrCk4UF2n9dfcaeHBa9YjQJsYHAdJZChHdyRyRexR69EN?cluster=devnet) |
| Verify batch 3 | [4S1nMTP...](https://explorer.solana.com/tx/4S1nMTPnTJV3P5xKgDzU8bH2gPm9UYVMX99VGYKrmgGd3FXutmkDDyE8hYdticMBSKVP7eWgifjaQ3RAQpvL2pSA?cluster=devnet) |
| Verify batch 4 | [4m7usVn...](https://explorer.solana.com/tx/4m7usVnZuv9eqQCGwyZeQhbXYkNi53i7DiAJvnYLvHjzSRHxU2SwmQJadNQ6ce28ZBSDMuDQ8tc5XkbPQSLtvxUW?cluster=devnet) |
| Verify batch 5 | [53WgRZa...](https://explorer.solana.com/tx/53WgRZa4xCnAqaTmNBQRyJeUNM4XPdArWzaQiVJUyXBDVRWpUJwdCbdPZxLnksXrBhkJFfb59Aj8ofEzndNtzXmb?cluster=devnet) |

---

## Terminal Output

### Upload run (200 entries)

```
Authority : Ax9n8rCEJGQTeGAnG7QVwPuRyDMH6XgwDYBMdyB5gibi
Store PDA : AYgUBAzgH9Qhz7Z674LUq8BvoZZ2iSKF7t2nGzX4jF14
Program ID: 9GqrNp8jRKYTm2MfMdMVt1NwgGwETcsFrTUQSWeAmfHa
Balance   : 10.1510 SOL

[1/3] Store already exists — skipping initialize
[2/3] Uploading 100 dummy wallet entries...
  ✓ batch 1/5 (20 entries) : https://explorer.solana.com/tx/2FPFXy6W...
  ✓ batch 2/5 (20 entries) : https://explorer.solana.com/tx/5xnuoCGN...
  ✓ batch 3/5 (20 entries) : https://explorer.solana.com/tx/3S9PMzn4...
  ✓ batch 4/5 (20 entries) : https://explorer.solana.com/tx/4t7aazGs...
  ✓ batch 5/5 (20 entries) : https://explorer.solana.com/tx/2QDqrqYk...
[3/3] Verifying on-chain data...
  authority : Ax9n8rCEJGQTeGAnG7QVwPuRyDMH6XgwDYBMdyB5gibi
  count     : 200
  entries   : 200
  First 5 entries:
    [0] wallet=DDNy18sB... score=17  confidence=71
    [1] wallet=2xWgY31H... score=94  confidence=58
    [2] wallet=GXrhgnD9... score=73  confidence=75
    [3] wallet=48NZhkWQ... score=58  confidence=74
    [4] wallet=B8gvc4H1... score=84  confidence=78
✓ Done.
```

### Verify run (second batch, 200 → 400 entries)

```
[1/3] Current state — 300 entries on-chain  ← (state before second verify run)
[2/3] Uploading second batch of 100 new entries...
  ✓ batch 1/5 (20 entries) : https://explorer.solana.com/tx/58XRo57d...
  ✓ batch 2/5 (20 entries) : https://explorer.solana.com/tx/3v3x1v2f...
  ✓ batch 3/5 (20 entries) : https://explorer.solana.com/tx/4S1nMTPn...
  ✓ batch 4/5 (20 entries) : https://explorer.solana.com/tx/4m7usVnZ...
  ✓ batch 5/5 (20 entries) : https://explorer.solana.com/tx/53WgRZa4...
[3/3] Verifying append...
  count before : 300
  count after  : 400
  delta        : +100 ✓
  Last 5 appended entries:
    [396] wallet=8Kweuk...9ChB  score=2   confidence=75
    [397] wallet=2jZ2MQ...Kxqz  score=37  confidence=66
    [398] wallet=5UcYmW...rtMR  score=56  confidence=90
    [399] wallet=44djyn...wyvV  score=42  confidence=72
    [400] wallet=8FvNZ8...U5Br  score=15  confidence=57
  Account size : 16,368 bytes
✓ All checks passed.
```

---

## Cost Breakdown

| Action | Cost |
|--------|------|
| `anchor deploy` | ~0.0025 SOL |
| `initialize` (100-entry alloc) | ~0.0009 SOL |
| Per `upsert_batch` tx fee | ~0.000005 SOL |
| Realloc rent per 100 new entries | ~0.00068 SOL |
| 10 batch txs (400 entries total) | ~0.000050 SOL |
| **Total spent** | **~0.0249 SOL** |

Starting: 10.1759 SOL → Final: 10.1510 SOL = **0.0249 SOL**

Rent is fully recoverable by closing the account.

---

## How to Run

### Prerequisites

```bash
cd upload_script
npm install

# Keypair path (defaults to Solana CLI default)
export KEYPAIR_PATH=~/.config/solana/id.json

# Optional: custom RPC
export RPC_URL=https://api.devnet.solana.com
```

### Upload 100 entries

```bash
npm run upload
```

Safe to re-run — `initialize` is skipped if the store already exists.

### Verify + second batch

```bash
npm run verify
```

Prints all on-chain entries, uploads 100 more, confirms the count delta.

### Read account from any client (no script needed)

```typescript
const [storePda] = PublicKey.findProgramAddressSync(
  [Buffer.from("score_store"), authorityPublicKey.toBuffer()],
  PROGRAM_ID
);
const store = await program.account.scoreStore.fetch(storePda);
// store.entries → WalletEntry[]
// store.count   → number of unique wallets
```

---

## Technical Documentation

### Instruction: `initialize`

Creates the PDA store and sets the permanent authority.

**Args:** none

| Account | Mut | Signer | Description |
|---------|-----|--------|-------------|
| `score_store` | ✓ | — | PDA created here, space for 100 entries |
| `authority` | ✓ | ✓ | Pays rent, becomes permanent write authority |
| `system_program` | — | — | Required for account creation |

**PDA seeds:** `["score_store", authority_pubkey]`

**Who can call:** Anyone, once per keypair. Second call fails — PDA already exists.

---

### Instruction: `upsert_batch`

Uploads up to 100 wallet entries. Updates score/confidence if wallet exists, appends if new. Reallocates account space automatically.

**Args:**

| Param | Type | Constraint |
|-------|------|------------|
| `batch` | `Vec<WalletEntry>` | Max 100 items |

| Account | Mut | Signer | Description |
|---------|-----|--------|-------------|
| `score_store` | ✓ | — | Grows via realloc as needed |
| `authority` | ✓ | ✓ | Must match `store.authority` — else `Unauthorized` (6001) |
| `system_program` | — | — | Required for realloc rent transfer |

**Upsert logic:** O(n) scan per entry. Match on `wallet` pubkey → overwrite `score` + `confidence` and keep `count` the same. No match → append and increment `count`.

**Who can call:** Only the keypair set during `initialize`. Any other signer is rejected.

---

### Account Schema

#### `ScoreStore`

| Field | Type | Bytes | Notes |
|-------|------|-------|-------|
| discriminator | `[u8; 8]` | 8 | Anchor account tag, auto-set |
| `authority` | `Pubkey` | 32 | Only signer allowed to call `upsert_batch` |
| `count` | `u32` | 4 | Total unique wallets stored |
| `entries` | `Vec<WalletEntry>` | 4 + (34 × n) | 4-byte length prefix + packed entries |

#### `WalletEntry`

| Field | Type | Bytes | Notes |
|-------|------|-------|-------|
| `wallet` | `Pubkey` | 32 | Wallet address |
| `score` | `u8` | 1 | Trust score, 0–100 |
| `confidence` | `u8` | 1 | Confidence value, 0–100 |
| **Total** | | **34** | Per entry |

**Account size at full capacity (10,000 entries):**
```
8 + 32 + 4 + 4 + (34 × 10,000) = 340,048 bytes ≈ 332 KB
```

---

### Realloc Notes

- Account initializes with space for 100 entries (~3.4 KB)
- Every `upsert_batch` call triggers `realloc` to expand if needed
- **Solana hard limit: 10 KB growth per transaction.** 100 entries × 34 bytes = 3,400 bytes — well within the 10,240 byte limit. This is why 100 is the max batch size.
- Realloc lamports are pulled from `authority` automatically via `system_program`
- `realloc::zero = false` — new memory is not zeroed; safe because we only read bytes we wrote

---

### Capacity Table

| Entries | Account Size | Rent (approx) | Batches to reach |
|---------|-------------|---------------|-----------------|
| 100 | 3,448 B | ~0.025 SOL | 1 |
| 400 | 13,648 B | ~0.098 SOL | 4 ← current |
| 1,000 | 34,048 B | ~0.240 SOL | 10 |
| 5,000 | 170,048 B | ~1.19 SOL | 50 |
| **10,000** | **340,048 B** | **~2.37 SOL** | **100** |

**To expand beyond 10,000:** change `MAX_ENTRIES` in `lib.rs` and redeploy. No other changes needed — realloc and vec logic scale automatically.

---

### Wire Encoding for `upsert_batch`

For clients that can't use the Anchor coder (e.g. version mismatch), encode manually:

```
[ 8 bytes discriminator ][ 4 bytes u32 LE vec length ][ N × 34 bytes entries ]
```

Discriminator from IDL: `[145, 185, 128, 208, 71, 152, 162, 105]`

Each entry: `[ 32 bytes pubkey ][ 1 byte score ][ 1 byte confidence ]`

---

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `KEYPAIR_PATH` | `~/.config/solana/id.json` | Path to authority keypair JSON |
| `RPC_URL` | `clusterApiUrl("devnet")` | Solana RPC endpoint |

### Error Codes

| Code | Name | Condition |
|------|------|-----------|
| 6000 | `BatchTooLarge` | `batch.len() > 100` |
| 6001 | `Unauthorized` | Signer ≠ `store.authority` |
| 6002 | `InvalidScore` | `score > 100` |
| 6003 | `InvalidConfidence` | `confidence > 100` |
| 6004 | `StoreFull` | `entries.len() == 10,000` |