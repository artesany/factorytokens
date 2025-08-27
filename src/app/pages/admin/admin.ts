// import { Component, OnInit, inject } from '@angular/core';
// import { CommonModule, NgIf } from '@angular/common';
// import { TransactionService } from '../../transactions/transaction.service';
// import { TransactionData } from '../../transactions/transaction.model';
// import { ShortenHashPipe } from '../../shared/pipes/shorten-hash.pipe-pipe';

// @Component({
//   selector: 'app-admin',
//   standalone: true,
//   imports: [CommonModule, ShortenHashPipe, NgIf],
//   templateUrl: './admin.html',
// })
// export class Admin implements OnInit {
//   private transactionService = inject(TransactionService);

//   transactions: TransactionData[] = [];
//   pageSize = 10;
//   currentPage = 1;
//   lastTimestamps: (number | undefined)[] = [];
//   loading = false;
//   hasMore = true;

//   ngOnInit() { this.loadPage(1); }

//   async loadPage(page: number) {
//     if (this.loading) return;
//     this.loading = true;

//     const startAfter = page > 1 ? this.lastTimestamps[page-2] : undefined;
//     const result = await this.transactionService.getTransactionsPage(this.pageSize, startAfter);

//     this.transactions = result.data;
//     this.lastTimestamps[page-1] = result.lastTimestamp ?? undefined;
//     this.currentPage = page;
//     this.hasMore = !!result.lastTimestamp;

//     this.loading = false;
//   }

//   async nextPage() { if (this.hasMore) await this.loadPage(this.currentPage + 1); }
//   async prevPage() { if (this.currentPage > 1) await this.loadPage(this.currentPage - 1); }
// }
