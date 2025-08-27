import { Injectable } from '@angular/core';
import { Transaction, SystemProgram, LAMPORTS_PER_SOL, PublicKey, Connection } from '@solana/web3.js';
import { SolWalletService } from './sol-wallet.service';
import { Firestore, collection, addDoc } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root',
})
export class SolanaPagosService {
  constructor(
    private walletService: SolWalletService,
    private firestore: Firestore
  ) {}

  /** Enviar SOL y guardar la transacción en Firestore */
  async enviarSOL(to: string, amount: number) {
    const connection: Connection = this.walletService.getConnection();
    const fromPubkey: PublicKey | null = this.walletService.getPublicKey();

    if (!fromPubkey) throw new Error('Wallet not connected');

    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey,
        toPubkey: new PublicKey(to),
        lamports: amount * LAMPORTS_PER_SOL,
      })
    );

    try {
      // Enviar transacción a la blockchain
      const signature = await this.walletService['wallet']?.sendTransaction(transaction, connection);
      if (!signature) throw new Error('No transaction signature returned');

      // Esperar confirmación
      await connection.confirmTransaction(signature, 'confirmed');

      // Guardar en Firestore
      await this.guardarTransaccion({
        signature,
        from: fromPubkey.toString(),
        to,
        amount,
      });

      console.log('Transacción completada y guardada:', signature);
      return signature;
    } catch (err) {
      console.error('Error en la transacción:', err);
      throw err;
    }
  }

  /** Obtener balance actual */
  async getBalance() {
    const connection: Connection = this.walletService.getConnection();
    const pubkey: PublicKey | null = this.walletService.getPublicKey();

    if (!pubkey) return 0;

    try {
      const balance = await connection.getBalance(pubkey);
      return balance / LAMPORTS_PER_SOL;
    } catch (err) {
      console.error('Error obteniendo balance:', err);
      return 0;
    }
  }

  /** Guardar la transacción en Firestore */
  private async guardarTransaccion(record: {
    signature: string;
    from: string;
    to: string;
    amount: number;
  }) {
    try {
      const colRef = collection(this.firestore, 'trans-solana');
      await addDoc(colRef, {
        ...record,
        timestamp: Date.now(),
      });
      console.log('Transacción guardada en Firestore');
    } catch (err) {
      console.error('Error guardando transacción en Firestore:', err);
    }
  }
}
