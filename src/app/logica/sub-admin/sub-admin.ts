// // sub-admin.component.ts
// import { Component, OnInit, inject } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { EthTransactionService, TransactionData } from '../../services/eth-transaction.service';
// import { EthService } from '../../services/eth.service';
// import { ShortenHashPipe } from '../shorten-hash.pipe';

// @Component({
//   selector: 'app-sub-admin',
//   standalone: true,
//   imports: [CommonModule, ShortenHashPipe],
//   template: `
//     <div class="container">
//       <h2>Gestión de Transacciones</h2>

//       <div *ngIf="transactions.length === 0 && !loading" class="no-transactions">
//         No hay transacciones para mostrar.
//       </div>

//       <div *ngIf="loading" class="loading">
//         Cargando transacciones...
//       </div>

//       <div *ngFor="let tx of transactions" class="transaction-item">
//         <div class="tx-info">
//           <span class="tx-hash">{{ tx.hash | shortenHash }}</span>
//           <span class="tx-from">De: {{ tx.from | shortenHash }}</span>
//           <span class="tx-direction">→</span>
//           <span class="tx-to">{{ tx.to | shortenHash }}</span>
//           <span class="tx-amount">{{ tx.amount }} ETH</span>
//           <span class="tx-status" 
//                 [class.success]="tx.status === 'confirmed'" 
//                 [class.failed]="tx.status === 'failed'">
//             {{ tx.status }}
//           </span>
//           <span class="tx-date">{{ tx.timestamp * 1 | date:'dd/MM/yyyy HH:mm:ss' }}</span>
//         </div>
//       </div>

//       <div class="pagination-controls">
//         <button (click)="prevPage()" [disabled]="currentPage === 1 || loading">← Anterior</button>
//         <span>Página {{ currentPage }}</span>
//         <button (click)="nextPage()" [disabled]="!hasMore || loading">Siguiente →</button>
//       </div>
//     </div>
//   `,
//   styles: [`
//     .container { padding: 20px; font-family: Arial, sans-serif; }
//     .no-transactions, .loading { text-align: center; padding: 20px; color: #666; }
//     .transaction-item { border: 1px solid #ddd; border-radius: 4px; padding: 10px; margin-bottom: 10px; background-color: #f9f9f9; }
//     .tx-info { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
//     .tx-direction { color: #999; }
//     .tx-status.success { color: #4caf50; font-weight: bold; }
//     .tx-status.failed { color: #f44336; font-weight: bold; }
//     .pagination-controls { display: flex; justify-content: center; align-items: center; gap: 16px; margin-top: 20px; }
//     button { padding: 8px 16px; border: none; border-radius: 4px; cursor: pointer; }
//     button:disabled { background-color: #ccc; cursor: not-allowed; }
//   `]
// })
// export class SubAdmin implements OnInit {
//   transactions: TransactionData[] = [];
//   pageSize = 10;
//   currentPage = 1;
//   lastTimestamps: (number | undefined)[] = [];
//   loading = false;
//   hasMore = true;

//   private ethService = inject(EthService);
//   private ethTransaction = inject(EthTransactionService);

//   ngOnInit() {
//     this.loadPage(1);
//   }

//   async loadPage(pageNumber: number) {
//     if (this.loading) return;
//     this.loading = true;

//     try {
//       const startAfterTimestamp: number = pageNumber > 1
//         ? this.lastTimestamps[pageNumber - 2] ?? 0
//         : 0;

//       const result = await this.ethTransaction.getTransactionsPage(
//         this.pageSize.toString(),
//         startAfterTimestamp
//       );

//       this.transactions = result.transactions;
//       this.lastTimestamps[pageNumber - 1] = result.lastTimestamp ?? 0;
//       this.currentPage = pageNumber;

//       // Determinar si hay más páginas
//       this.hasMore = result.lastTimestamp !== null && result.transactions.length === this.pageSize;

//       // 🔹 Refrescar balance y recargar transacciones
//       await this.ethService.refreshAll();

//     } catch (error) {
//       console.error('Error cargando página:', error);
//     } finally {
//       this.loading = false;
//     }
//   }

//   async nextPage() {
//     await this.loadPage(this.currentPage + 1);
//   }

//   async prevPage() {
//     if (this.currentPage === 1) return;
//     await this.loadPage(this.currentPage - 1);
//   }
// }
