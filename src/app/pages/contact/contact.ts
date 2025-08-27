// import { Component } from '@angular/core';
// import { TransactionService } from '../../modelos/transaction.service';
// import { NgIf } from '@angular/common';

// @Component({
//   selector: 'app-contact',
//   template: `
//     <button (click)="connectWallet()">Conectar Wallet</button>
//     <button (click)="testTx()">Probar transacción</button>
//     <button (click)="payEth()">Pagar Ethereum</button>
//     <button (click)="sendToken()">Enviar Token</button>

//     <div *ngIf="walletAddress">Wallet conectada: {{ walletAddress }}</div>
//     <div *ngIf="ethBalance">Balance ETH: {{ ethBalance }}</div>
//     <div *ngIf="txResult">Última Tx Hash: {{ txResult }}</div>
//     <div *ngIf="sendTxResult">Token enviado, Tx Hash: {{ sendTxResult }}</div>
//   `,
//   imports:[NgIf],
// })
// export class ContactComponent {
//   walletAddress: string | null = null;
//   ethBalance: string | null = null;
//   txResult: string | null = null;
//   sendTxResult: string | null = null;

//   recipient = '0x...'; // Dirección del receptor del token
//   tokenAmount = '100'; // Cantidad de token a enviar
//   tokenAddress = '0x...'; // Dirección del contrato del token ERC20

//   constructor(private txService: TransactionService) {}

//   async connectWallet() {
//     try {
//       this.walletAddress = await this.txService.connectWallet();
//       this.ethBalance = await this.txService.getEthBalance(this.walletAddress);
//       console.log('Wallet conectada:', this.walletAddress, 'Balance:', this.ethBalance);
//     } catch (err) {
//       console.error('Error conectando wallet:', err);
//     }
//   }

//   async testTx() {
//     try {
//       const receipt: any = await this.txService.testTransaction();
//       this.txResult = receipt.transactionHash;
//       console.log('✅ Test transaction receipt:', receipt);
//     } catch (err) {
//       console.error('❌ Error test transaction:', err);
//     }
//   }

//   async payEth() {
//     try {
//       const receipt: any = await this.txService.payEthereum(0.01, '0x...'); // Cambia la dirección
//       this.txResult = receipt.transactionHash;
//       console.log('✅ Ethereum payment receipt:', receipt);
//     } catch (err) {
//       console.error('❌ Error Ethereum payment:', err);
//     }
//   }

//   async sendToken() {
//     try {
//       const receipt: any = await this.txService.sendERC20(
//         this.tokenAddress,
//         this.recipient,
//         this.tokenAmount
//       );
//       this.sendTxResult = receipt.transactionHash;
//       console.log('✅ Token enviado, receipt:', receipt);
//     } catch (err) {
//       console.error('❌ Error enviando token:', err);
//     }
//   }
// }
