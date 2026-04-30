use anchor_lang::prelude::*;
use anchor_lang::system_program;

declare_id!("9GqrNp8jRKYTm2MfMdMVt1NwgGwETcsFrTUQSWeAmfHa");

// -- Constants --
pub const MAX_ENTRIES: usize = 10_000;
pub const BATCH_SIZE: usize = 100;
pub const STORE_SEED: &[u8] = b"score_store";

// Base size: discriminator(8) + authority(32) + count(4) + vec_prefix(4)
pub const BASE_SIZE: usize = 8 + 32 + 4 + 4;
// Per entry: wallet(32) + score(1) + confidence(1)
pub const ENTRY_SIZE: usize = 34;

#[program]
pub mod axtr_scores{
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        let store = &mut ctx.accounts.score_store;
        store.authority = ctx.accounts.authority.key();
        store.count = 0;
        store.entries = Vec::new();
        Ok(())
    }

    pub fn upsert_batch(ctx: Context<UpsertBatch>, batch: Vec<WalletEntry>) -> Result<()> {
        require!(batch.len() <= BATCH_SIZE, TrustError::BatchTooLarge);

        let store = &mut ctx.accounts.score_store;
        require!(
            store.authority == ctx.accounts.authority.key(),
            TrustError::Unauthorized
        );

        for entry in batch.iter() {
            require!(entry.score <= 100, TrustError::InvalidScore);
            require!(entry.confidence <= 100, TrustError::InvalidConfidence);

            if let Some(existing) = store.entries.iter_mut().find(|e| e.wallet == entry.wallet) {
                existing.score = entry.score;
                existing.confidence = entry.confidence;
            } else {
                require!(store.entries.len() < MAX_ENTRIES, TrustError::StoreFull);
                store.entries.push(WalletEntry {
                    wallet: entry.wallet,
                    score: entry.score,
                    confidence: entry.confidence,
                });
                store.count += 1;
            }
        }

        Ok(())
    }
}

// -- Accounts --

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(
        init,
        payer = authority,
        space = BASE_SIZE + (ENTRY_SIZE * 100), // start with 100-entry capacity
        seeds = [STORE_SEED, authority.key().as_ref()],
        bump
    )]
    pub score_store: Account<'info, ScoreStore>,

    #[account(mut)]
    pub authority: Signer<'info>,

    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
#[instruction(batch: Vec<WalletEntry>)]
pub struct UpsertBatch<'info> {
    #[account(
        mut,
        seeds = [STORE_SEED, authority.key().as_ref()],
        bump,
        realloc = compute_new_size(&score_store, batch.len()),
        realloc::payer = authority,
        realloc::zero = false,
    )]
    pub score_store: Account<'info, ScoreStore>,

    #[account(mut)]
    pub authority: Signer<'info>,

    pub system_program: Program<'info, System>,
}

// -- State --

#[account]
pub struct ScoreStore {
    pub authority: Pubkey,
    pub count: u32,
    pub entries: Vec<WalletEntry>,
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, Debug)]
pub struct WalletEntry {
    pub wallet: Pubkey,
    pub score: u8,
    pub confidence: u8,
}

// -- Errors --

#[error_code]
pub enum TrustError {
    #[msg("Batch exceeds 100 entries")]
    BatchTooLarge,
    #[msg("Signer is not the store authority")]
    Unauthorized,
    #[msg("Score must be 0-100")]
    InvalidScore,
    #[msg("Confidence must be 0-100")]
    InvalidConfidence,
    #[msg("Store has reached 10,000 entry limit")]
    StoreFull,
}

// -- Helpers --

fn compute_new_size(store: &Account<ScoreStore>, incoming: usize) -> usize {
    // Worst case: all incoming are new entries
    let current_cap = store.entries.capacity().max(store.entries.len());
    let needed = store.entries.len() + incoming;
    let new_cap = needed.max(current_cap);
    BASE_SIZE + (ENTRY_SIZE * new_cap.min(MAX_ENTRIES))
}
