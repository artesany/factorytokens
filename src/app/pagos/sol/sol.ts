import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SolWalletService } from '../../services-solana/sol-wallet.service';
import { SolanaPagosService } from '../../services-solana/solana-pagos.service';
import { PublicKey } from '@solana/web3.js';

interface TransaccionLocal {
  signature: string;
  from: string;
  to: string;
  amount: number;
  timestamp: number;
  reciente?: boolean; // indica que es una transacción recién enviada
}

interface Toast {
  message: string;
  id: number;
}

@Component({
  selector: 'app-sol',
  templateUrl: './sol.html',
  styleUrl: './sol.scss',
  imports: [NgFor, FormsModule, CommonModule],
})
export class Sol implements OnInit {
  balance = 0;
  recipient = '';
  amount = 0;
  sending = false;
  loadingAirdrop = false;

  transacciones: TransaccionLocal[] = []; // historial en memoria
  toasts: Toast[] = [];
  private toastCounter = 0;

  constructor(
    public walletService: SolWalletService,
    private pagosService: SolanaPagosService
  ) {}

  ngOnInit() {
    this.walletService.currentAccount$.subscribe(() => {
      this.updateBalance();
    });
  }

  connectWallet(walletName: 'phantom' | 'solflare' | 'torus') {
    this.walletService.initWallet(walletName);
  }

  disconnectWallet() {
    this.walletService.disconnectWallet();
    this.balance = 0;
  }

  async updateBalance() {
    this.balance = await this.pagosService.getBalance();
  }

  /** Validar si la dirección es una PublicKey válida */
  private esDireccionValida(address: string): boolean {
    try {
      new PublicKey(address);
      return true;
    } catch {
      return false;
    }
  }

  /** Enviar SOL y guardar solo en memoria */
  async sendTransaction() {
    const direccion = this.recipient.trim(); // limpia espacios al inicio y fin

    if (!direccion || this.amount <= 0) {
      alert('Ingresa destinatario y cantidad válida');
      return;
    }

    if (!this.esDireccionValida(direccion)) {
      alert('La dirección ingresada no es válida');
      return;
    }

    this.sending = true;
    try {
      const sig = await this.pagosService.enviarSOL(direccion, this.amount);

      // Guardar en memoria con estado "reciente"
      const tx: TransaccionLocal = {
        signature: sig,
        from: this.walletService.getPublicKey()!.toString(),
        to: direccion,
        amount: this.amount,
        timestamp: Date.now(),
        reciente: true,
      };
      this.transacciones.push(tx);
      this.updateBalance();

      // Mostrar toast flotante
      this.showToast(`Transacción enviada: ${this.amount} SOL a ${direccion}`);

      // Quitar marca de reciente después de 5 segundos
      setTimeout(() => {
        tx.reciente = false;
      }, 5000);

    } catch (err) {
      console.error(err);
      alert('Error al enviar SOL: ' + (err instanceof Error ? err.message : err));
    } finally {
      this.sending = false;
    }
  }

  /** Solicitar SOL de prueba en Devnet */
  async requestAirdrop() {
    const pubkey = this.walletService.getPublicKey();
    if (!pubkey) {
      alert('Wallet no conectada');
      return;
    }

    this.loadingAirdrop = true;
    try {
      const connection = this.walletService.getConnection();
      const signature = await connection.requestAirdrop(pubkey, 1);
      await connection.confirmTransaction(signature, 'confirmed');
      alert('Recibiste 1 SOL de prueba en Devnet!');
      this.updateBalance();
    } catch (err) {
      console.error('Error en airdrop:', err);
      alert('Error solicitando SOL de prueba: ' + (err instanceof Error ? err.message : err));
    } finally {
      this.loadingAirdrop = false;
    }
  }

  /** Limpiar la dirección automáticamente al pegar */
  onPaste(event: ClipboardEvent) {
    event.preventDefault();
    const paste = event.clipboardData?.getData('text') || '';
    this.recipient = paste.trim();
  }

  /** Mostrar toast temporal */
  showToast(message: string) {
    const id = this.toastCounter++;
    this.toasts.push({ message, id });

    // Eliminar toast después de 4 segundos
    setTimeout(() => {
      this.toasts = this.toasts.filter(t => t.id !== id);
    }, 4000);
  }
}
