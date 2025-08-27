// import { Injectable } from '@angular/core';
// import { Transaction } from './transaction.model';
// import { TransactionPage } from '../transactions/transaction-page/transaction-page';

// @Injectable({ providedIn: 'root' })
// export class TransactionService {

//   private transactions: Transaction[] = []; // Mock inicial

//   constructor() {}

//   // Obtener transacciones con paginación
//   getTransactions(limit = 10, lastTimestamp?: number): TransactionPage {
//     let filtered = this.transactions;

//     if (lastTimestamp) {
//       filtered = filtered.filter(tx => tx.timestamp < lastTimestamp);
//     }

//     const page = filtered
//       .sort((a, b) => b.timestamp - a.timestamp)
//       .slice(0, limit);

//     const last = page.length ? page[page.length - 1].timestamp : undefined;

//     return { transactions: page, lastTimestamp: last };
//   }

//   // Agregar nueva transacción
//   addTransaction(tx: Transaction) {
//     this.transactions.push(tx);
//     this.transactions.sort((a, b) => b.timestamp - a.timestamp);
//   }
// }
