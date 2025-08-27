// // eth.service.ts
// import { Injectable, inject, signal, effect } from '@angular/core';
// import { ethers } from 'ethers';
// import { EthWalletService } from './eth-wallet.service';
// import { EthTransactionService, TransactionData } from './eth-transaction.service';

// export interface GasEstimation {
//   gasLimit: bigint;
//   gasPrice: bigint;
//   gasFeeEth: string;
//   totalToPay: string;
//   adjustedAmount: string;
// }

// @Injectable({ providedIn: 'root' })
// export class EthService {
//   private walletService = inject(EthWalletService);
//   private transactionService = inject(EthTransactionService);

//   private _gasEstimation = signal<GasEstimation | null>(null);
//   public readonly gasEstimation = this._gasEstimation.asReadonly();

//   constructor() {
//     effect(() => {
//       const state = this.walletService.state();
//       if (state.isConnected && state.address) {
//         this.loadTransactions(state.address);
//       }
//     });
//   }

//   async connectWallet(): Promise<string> {
//     return await this.walletService.connectWallet();
//   }

//   async sendEth(to: string, amount: string): Promise<TransactionData> {
//     if (!this.walletService.isConnected()) {
//       throw new Error('Wallet no conectada');
//     }

//     const address = this.walletService.address();
//     if (!address) {
//       throw new Error('Dirección no disponible');
//     }

//     try {
//       const pendingTx: Omit<TransactionData, 'timestamp'> = {
//         userId: address,
//         hash: '',
//         from: address,
//         to,
//         amount,
//         status: 'pending'
//       };

//       await this.transactionService.addTransaction(pendingTx);

//       const txResponse = await this.walletService.sendEth(to, amount);
      
//       const txData: TransactionData = {
//         ...pendingTx,
//         hash: txResponse.hash,
//         timestamp: Date.now()
//       };

//       const receipt = await txResponse.wait();
      
//       if (receipt) {
//         txData.status = receipt.status === 1 ? 'confirmed' : 'failed';
//         if (receipt.gasUsed && receipt.gasPrice) {
//           txData.gasUsed = receipt.gasUsed.toString();
//           txData.gasPrice = receipt.gasPrice.toString();
//         }

//         await this.walletService.refreshBalance();
//       } else {
//         txData.status = 'failed';
//       }

//       return txData;

//     } catch (error: any) {
//       console.error('Error sending ETH:', error);
      
//       const failedTx: TransactionData = {
//         userId: this.walletService.address() || '',
//         hash: 'failed-' + Date.now(),
//         from: this.walletService.address() || '',
//         to,
//         amount,
//         timestamp: Date.now(),
//         status: 'failed'
//       };

//       await this.transactionService.addTransaction(failedTx);
//       throw new Error(error.message || 'Error al enviar ETH');
//     }
//   }

//    async refreshAll() {
//     const address = this.walletService.address();
//     if (!address) return;

//     await this.walletService.refreshBalance();
//     await this.loadTransactions(address);
//   }

//   async estimateGasCosts(to: string, amount: string): Promise<GasEstimation> {
//     if (!to || !amount || parseFloat(amount) <= 0) {
//       throw new Error('Dirección o monto inválido');
//     }

//     try {
//       const gasLimit = await this.walletService.estimateGas(to, amount);
//       const gasPrice = await this.walletService.getGasPrice();

//       const gasFee = gasLimit * gasPrice;
//       const gasFeeEth = ethers.formatEther(gasFee);
//       const amountWei = ethers.parseEther(amount);
//       const totalToPayWei = amountWei + gasFee;
//       const totalToPayEth = ethers.formatEther(totalToPayWei);

//       const estimation: GasEstimation = {
//         gasLimit,
//         gasPrice,
//         gasFeeEth,
//         totalToPay: totalToPayEth,
//         adjustedAmount: amount
//       };

//       this._gasEstimation.set(estimation);
//       return estimation;

//     } catch (error: any) {
//       console.error('Error estimating gas costs:', error);
//       this._gasEstimation.set(null);
//       throw new Error(error.message || 'Error al estimar costos de gas');
//     }
//   }

//   async calculateMaxSendableAmount(to: string): Promise<string> {
//     try {
//       const balance = this.walletService.balance();
//       const balanceWei = ethers.parseEther(balance);
      
//       const gasLimit = await this.walletService.estimateGas(to, balance);
//       const gasPrice = await this.walletService.getGasPrice();
//       const gasFee = gasLimit * gasPrice;

//       const maxAmountWei = balanceWei - gasFee;
//       if (maxAmountWei <= 0) {
//         return '0';
//       }

//       return ethers.formatEther(maxAmountWei);

//     } catch (error) {
//       console.error('Error calculating max amount:', error);
//       return '0';
//     }
//   }

//   private async loadTransactions(userId: string) {
//     try {
//       await this.transactionService.getUserTransactions(userId);
//     } catch (error) {
//       console.error('Error loading transactions:', error);
//     }
//   }

//   clearGasEstimation() {
//     this._gasEstimation.set(null);
//   }
// }