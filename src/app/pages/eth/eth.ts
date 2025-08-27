import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WalletService } from '../../wallets/wallet.service';
import { ShortenHashPipe } from '../../shared/pipes/shorten-hash.pipe-pipe';

@Component({
  selector: 'app-eth',
  standalone: true,
  imports: [CommonModule, FormsModule, ShortenHashPipe],
   templateUrl: './eth.html',
   styleUrls: ['./eth.scss'],

})
export class EthPage implements OnInit {
  walletService = inject(WalletService);
  
  sendData = {
    toAddress: '',
    amount: ''
  };
  
  isSending = false;
  sendError = '';
  sendSuccess = false;

  ngOnInit() {
    this.walletService.checkExistingConnection();
  }

  async connectWallet(): Promise<void> {
    try {
      await this.walletService.connect();
    } catch (error: any) {
      console.error('Error conectando wallet:', error);
    }
  }

  async disconnect(): Promise<void> {
    try {
      await this.walletService.disconnect();
    } catch (error) {
      console.error('Error desconectando wallet:', error);
    }
  }

  async sendEth(): Promise<void> {
    if (!this.sendData.toAddress || !this.sendData.amount) return;

    this.isSending = true;
    this.sendError = '';
    this.sendSuccess = false;

    try {
      await this.walletService.sendEth(this.sendData.toAddress, this.sendData.amount);
      
      this.sendSuccess = true;
      this.sendData = { toAddress: '', amount: '' };
      
      // El balance se actualiza automáticamente desde el servicio
      // No es necesario llamar manualmente a refreshBalance

    } catch (error: any) {
      this.sendError = error.message || 'Error al enviar ETH';
    } finally {
      this.isSending = false;
    }
  }
}