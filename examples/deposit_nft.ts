import { AnchorProvider, BN, Wallet } from "@coral-xyz/anchor";
import { LAMPORTS_PER_SOL, PublicKey, Transaction } from "@solana/web3.js";
import { TOKEN_PROGRAM_ID } from "@solana/spl-token";
import {
  CurveTypeAnchor,
  PoolTypeAnchor,
  TensorSwapSDK,
} from "@tensor-oss/tensorswap-sdk";
import { conn, keypair, nftMint, nftSource, whitelist } from "./common";

const provider = new AnchorProvider(conn, new Wallet(keypair), {
  commitment: "confirmed",
});
const swapSdk = new TensorSwapSDK({ provider });

(async () => {
  const data = await swapSdk.depositNft({
    owner: keypair.publicKey,
    // Whitelist used to create the pool.
    whitelist,
    // NFT to deposit.
    nftMint,
    nftSource,
    tokenProgram: TOKEN_PROGRAM_ID,
    // Use the original config of your pool.
    config: {
      poolType: PoolTypeAnchor.NFT,
      curveType: CurveTypeAnchor.Exponential,
      startingPrice: new BN(0.1 * LAMPORTS_PER_SOL),
      delta: new BN(0),
      mmCompoundFees: true,
      mmFeeBps: null,
    },
  });

  const tx = new Transaction().add(...data.tx.ixs);
})();
