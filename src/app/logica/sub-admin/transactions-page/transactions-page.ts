// import { Component, OnInit, inject } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { EthTransactionService, TransactionData } from '../../../services/eth-transaction.service';
// import { ShortenHashPipe } from '../../shorten-hash.pipe';

// @Component({
//   selector: 'app-transactions-page',
//   standalone: true,
//   imports: [CommonModule, ShortenHashPipe],
//   template: `
//     <div class="transactions">
//       <ul>
//         <li *ngFor="let tx of allTransactions | slice:(currentPage-1)*pageSize:(currentPage*pageSize)">
//           <span class="tx-hash">{{ tx.hash | shortenHash }}</span>
//           <span class="tx-from">De: {{ tx.from | shortenHash }}</span>
//           <span class="tx-to">→ {{ tx.to | shortenHash }}</span>
//           <span class="tx-amount">({{ tx.amount }} ETH)</span>
//           <span class="tx-status" [class.success]="tx.status === 'confirmed'" [class.failed]="tx.status === 'failed'">
//             {{ tx.status }}
//           </span>
//           <span class="tx-date">{{ tx.timestamp | date:'dd/MM/yyyy HH:mm:ss' }}</span>
//         </li>
//       </ul>

//       <div class="pagination-controls">
//         <button (click)="prevPage()" [disabled]="currentPage === 1 || loading">← Anterior</button>
//         <span>Página {{ currentPage }}</span>
//         <button (click)="nextPage()" [disabled]="currentPage*pageSize >= allTransactions.length || loading">Siguiente →</button>
//       </div>
//     </div>
//   `
// })
// export class TransactionsPage implements OnInit {
//   private txService = inject(EthTransactionService);

//   allTransactions: TransactionData[] = [];
//   pageSize = 5;
//   currentPage = 1;
//   loading = false;

//   ngOnInit() {
//     this.loadTransactions();
//   }

//   private async loadTransactions() {
//     this.loading = true;
//     try {
//       const userId = 'dummy-user'; // reemplazar por usuario real
//       this.allTransactions = await this.txService.getUserTransactions(userId);
//     } catch (error) {
//       console.error('Error cargando transacciones:', error);
//     } finally {
//       this.loading = false;
//     }
//   }

//   nextPage() {
//     if (this.currentPage * this.pageSize >= this.allTransactions.length) return;
//     this.currentPage++;
//   }

//   prevPage() {
//     this.currentPage = Math.max(1, this.currentPage - 1);
//   }
// }
