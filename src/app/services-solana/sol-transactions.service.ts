import { Injectable } from '@angular/core';
import { Transaction, SystemProgram, LAMPORTS_PER_SOL, PublicKey } from '@solana/web3.js';
import { SolWalletService } from './sol-wallet.service';

@Injectable({
  providedIn: 'root',
})
export class SolTransactionsService {
  constructor(private walletService: SolWalletService) {}

  async sendSOL(to: string, amount: number) {
    const connection = this.walletService.getConnection();
    const fromPubkey = this.walletService.getPublicKey();

    if (!fromPubkey) throw new Error('Wallet not connected');

    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey,
        toPubkey: new PublicKey(to),
        lamports: amount * LAMPORTS_PER_SOL,
      })
    );

    try {
      const signature = await this.walletService['wallet']?.sendTransaction(transaction, connection);
      if (!signature) throw new Error('No transaction signature returned');
      await connection.confirmTransaction(signature, 'confirmed');
      return signature;
    } catch (err) {
      console.error('Transaction error:', err);
      throw err;
    }
  }

  async getBalance() {
    const connection = this.walletService.getConnection();
    const pubkey = this.walletService.getPublicKey();

    if (!pubkey) return 0;

    try {
      const balance = await connection.getBalance(pubkey);
      return balance / LAMPORTS_PER_SOL;
    } catch (err) {
      console.error('Balance fetch error:', err);
      return 0;
    }
  }
}
