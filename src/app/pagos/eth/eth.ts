// import { Component, OnInit, OnDestroy, inject, effect } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
// import { MatButtonModule } from '@angular/material/button';
// import { MatCardModule } from '@angular/material/card';
// import { MatInputModule } from '@angular/material/input';
// import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
// import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
// import { Subject, takeUntil, debounceTime, distinctUntilChanged } from 'rxjs';
// import { MatIconModule } from '@angular/material/icon';
// import { EthService } from '../../services/eth.service';
// import { EthWalletService } from '../../services/eth-wallet.service';
// import { EthTransactionService, TransactionData } from '../../services/eth-transaction.service';
// import { ShortenHashPipe } from '../../logica/shorten-hash.pipe';

// @Component({
//   selector: 'app-eth',
//   standalone: true,
//   imports: [
//     CommonModule,
//     FormsModule,
//     ReactiveFormsModule,
//     MatButtonModule,
//     MatCardModule,
//     MatInputModule,
//     MatProgressSpinnerModule,
//     MatSnackBarModule,
//     MatIconModule,
//     ShortenHashPipe
//   ],
//   templateUrl: './eth.html',
//   styleUrls: ['./eth.scss']
// })
// export class Eth implements OnInit, OnDestroy {
//   private ethService = inject(EthService);
//   private walletService = inject(EthWalletService);
//   private transactionService = inject(EthTransactionService);
//   private snackBar = inject(MatSnackBar);

//   private destroy$ = new Subject<void>();

//   walletState = this.walletService.state;
//   gasEstimation = this.ethService.gasEstimation;

//   toAddress = new FormControl('');
//   amountControl = new FormControl('0.001');
//   loading = false;
//   statusMessage = '';

//   transactions: TransactionData[] = [];

//   constructor() {
//     effect(() => {
//       const state = this.walletService.state();
//       if (state.isConnected && state.address) {
//         this.loadTransactions(state.address);
//       }
//     });
//   }

//   ngOnInit() {
//     this.amountControl.valueChanges
//       .pipe(takeUntil(this.destroy$), debounceTime(500), distinctUntilChanged())
//       .subscribe(() => this.triggerGasCalculation());

//     this.toAddress.valueChanges
//       .pipe(takeUntil(this.destroy$), debounceTime(500), distinctUntilChanged())
//       .subscribe(() => this.triggerGasCalculation());

//     if (this.walletState().isConnected && this.walletState().address) {
//       this.loadTransactions(this.walletState().address!);
//     }
//   }

//   ngOnDestroy() {
//     this.destroy$.next();
//     this.destroy$.complete();
//   }

//   async connectWallet() {
//     this.loading = true;
//     this.statusMessage = 'Conectando con MetaMask...';
//     try {
//       await this.ethService.connectWallet();
//       this.statusMessage = 'Wallet conectada correctamente';
//       this.showSuccess('Wallet conectada correctamente');
//     } catch (error: any) {
//       this.statusMessage = `Error: ${error.message}`;
//       this.showError(error.message);
//     } finally {
//       this.loading = false;
//     }
//   }

//   async sendEth() {
//     if (!this.canSend) return;
//     this.loading = true;
//     this.statusMessage = 'Enviando transacción...';
//     try {
//       const to = this.toAddress.value;
//       const amount = this.amountControl.value;
//       if (!to || !amount) throw new Error('Dirección o monto inválido');

//       const txData = await this.ethService.sendEth(to, amount);
//       this.statusMessage = `Transacción ${txData.status === 'confirmed' ? 'exitosa' : 'fallida'}`;

//       if (txData.status === 'confirmed') {
//         this.showSuccess('Transacción exitosa');
//         this.transactions.unshift(txData);
//       } else {
//         this.showError('La transacción falló');
//       }

//       this.resetForm();
//     } catch (error: any) {
//       this.statusMessage = `Error: ${error.message}`;
//       this.showError(error.message);
//     } finally {
//       this.loading = false;
//     }
//   }

//   async triggerGasCalculation() {
//     const to = this.toAddress.value;
//     const amount = this.amountControl.value;
//     if (!to || !amount || parseFloat(amount) <= 0) {
//       this.ethService.clearGasEstimation();
//       return;
//     }
//     try {
//       await this.ethService.estimateGasCosts(to, amount);
//     } catch (error) {
//       console.error('Error calculating gas:', error);
//     }
//   }

//   async setMaxAmount() {
//     if (!this.walletState().isConnected || !this.toAddress.value || !this.walletState().address) return;
//     try {
//       const maxAmount = await this.ethService.calculateMaxSendableAmount(this.toAddress.value);
//       this.amountControl.setValue(maxAmount);
//       this.triggerGasCalculation();
//     } catch (error) {
//       console.error('Error setting max amount:', error);
//       this.showError('Error al calcular el monto máximo');
//     }
//   }

//   increaseAmount(step: number = 0.001) {
//     const current = parseFloat(this.amountControl.value || '0');
//     this.amountControl.setValue((current + step).toFixed(6));
//   }

//   decreaseAmount(step: number = 0.001) {
//     const current = parseFloat(this.amountControl.value || '0');
//     this.amountControl.setValue(Math.max(0, current - step).toFixed(6));
//   }

//   private async loadTransactions(userId: string) {
//     try {
//       this.transactions = await this.transactionService.getUserTransactions(userId);
//     } catch (error) {
//       console.error('Error loading transactions:', error);
//       this.showError('Error al cargar el historial de transacciones');
//     }
//   }

//   private resetForm() {
//     this.toAddress.setValue('');
//     this.amountControl.setValue('0.001');
//     this.ethService.clearGasEstimation();
//   }

//   private showError(message: string) {
//     this.snackBar.open(message, 'Cerrar', { duration: 5000, panelClass: ['error-snackbar'] });
//   }

//   private showSuccess(message: string) {
//     this.snackBar.open(message, 'Cerrar', { duration: 3000, panelClass: ['success-snackbar'] });
//   }

//   get canSend(): boolean {
//     const amount = parseFloat(this.amountControl.value || '0');
//     const to = this.toAddress.value;
//     const hasGasEstimation = !!this.gasEstimation();
//     const balance = parseFloat(this.walletState().balance);
//     return !this.loading && !!to && to.length === 42 && amount > 0 && hasGasEstimation && balance >= amount;
//   }
// }
