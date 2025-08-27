import { Injectable } from '@angular/core';
import { Connection, PublicKey, Commitment } from '@solana/web3.js';
import {
  PhantomWalletAdapter,
  SolflareWalletAdapter,
  TorusWalletAdapter,
} from '@solana/wallet-adapter-wallets';
import { BehaviorSubject } from 'rxjs';
import { WalletAdapter, WalletError } from '@solana/wallet-adapter-base';

type SupportedWallet =
  | PhantomWalletAdapter
  | SolflareWalletAdapter
  | TorusWalletAdapter;

@Injectable({
  providedIn: 'root',
})
export class SolWalletService {
  private connection: Connection;
  private wallet: SupportedWallet | null = null;

  public currentAccount$ = new BehaviorSubject<PublicKey | null>(null);
  public connected$ = new BehaviorSubject<boolean>(false);

  constructor() {
    this.connection = new Connection('https://api.devnet.solana.com', {
      commitment: 'confirmed' as Commitment,
    });
  }

  /** Inicializar wallet y conectar */
async initWallet(walletName: 'phantom' | 'solflare' | 'torus') {
  switch (walletName) {
    case 'phantom':
      this.wallet = new PhantomWalletAdapter();
      break;
    case 'solflare':
      this.wallet = new SolflareWalletAdapter();
      break;
    case 'torus':
      this.wallet = new TorusWalletAdapter();
      break;
  }

  if (!this.wallet) return;

  // Registrar eventos
  this.wallet.on('connect', () => {
    this.connected$.next(true);
    this.currentAccount$.next(this.wallet?.publicKey || null);
    console.log('Wallet connected:', this.wallet?.publicKey?.toString());
  });

  this.wallet.on('disconnect', () => {
    this.connected$.next(false);
    this.currentAccount$.next(null);
    console.log('Wallet disconnected');
  });

  try {
    // Intentar conectar directamente
    await this.wallet.connect();
  } catch (err) {
    console.error('Wallet connection error:', err);
    alert(
      'Error connecting wallet. Please install Phantom, Solflare, or Torus: ' +
        (err instanceof Error ? err.message : err)
    );
  }
}


  /** Desconectar wallet */
  async disconnectWallet() {
    if (this.wallet?.connected) {
      await this.wallet.disconnect();
    }
  }

  /** Obtener public key */
  getPublicKey(): PublicKey | null {
    return this.wallet?.publicKey || null;
  }

  /** Obtener conexión */
  getConnection(): Connection {
    return this.connection;
  }
}
