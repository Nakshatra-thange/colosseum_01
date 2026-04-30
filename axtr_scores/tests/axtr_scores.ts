import * as anchor from "@anchor-lang/core";
import { Program } from "@anchor-lang/core";
import { AxtrScores } from "../target/types/axtr_scores";

describe("axtr_scores", () => {
  // Configure the client to use the local cluster.
  anchor.setProvider(anchor.AnchorProvider.env());

  const program = anchor.workspace.axtrScores as Program<AxtrScores>;

  it("Is initialized!", async () => {
    // Add your test here.
    const tx = await program.methods.initialize().rpc();
    console.log("Your transaction signature", tx);
  });
});
