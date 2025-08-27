// // eth-transaction.service.ts
// import { Injectable, inject } from '@angular/core';
// import { Firestore, collection, addDoc, query, where, getDocs, orderBy } from '@angular/fire/firestore';

// export interface TransactionData {
//   userId: string;
//   hash: string;
//   from: string;
//   to: string;
//   amount: string;
//   timestamp: number;
//   status: 'pending' | 'confirmed' | 'failed';
//   gasUsed?: string;
//   gasPrice?: string;
// }

// @Injectable({ providedIn: 'root' })
// export class EthTransactionService {
//   private firestore = inject(Firestore);

//   async addTransaction(txData: Omit<TransactionData, 'timestamp'>): Promise<void> {
//     try {
//       const txCollection = collection(this.firestore, 'transactions');
//       await addDoc(txCollection, {
//         ...txData,
//         timestamp: Date.now()
//       });
//     } catch (error) {
//       console.error('Error adding transaction:', error);
//       throw new Error('Error al guardar la transacción');
//     }
//   }

//   async getUserTransactions(userId: string): Promise<TransactionData[]> {
//     try {
//       const txCollection = collection(this.firestore, 'transactions');
//       const q = query(
//         txCollection, 
//         where('userId', '==', userId), 
//         orderBy('timestamp', 'desc')
//       );
      
//       const snapshot = await getDocs(q);
//       return snapshot.docs.map(doc => {
//         const data = doc.data();
//         return {
//           id: doc.id,
//           userId: data['userId'],
//           hash: data['hash'],
//           from: data['from'],
//           to: data['to'],
//           amount: data['amount'],
//           timestamp: data['timestamp'],
//           status: data['status'],
//           gasUsed: data['gasUsed'] || '',
//           gasPrice: data['gasPrice'] || ''
//         } as TransactionData;
//       });
//     } catch (error) {
//       console.error('Error getting user transactions:', error);
//       return [];
//     }
//   }

//   async getPendingTransactions(userId: string): Promise<TransactionData[]> {
//     try {
//       const txCollection = collection(this.firestore, 'transactions');
//       const q = query(
//         txCollection, 
//         where('userId', '==', userId),
//         where('status', '==', 'pending'),
//         orderBy('timestamp', 'desc')
//       );
      
//       const snapshot = await getDocs(q);
//       return snapshot.docs.map(doc => {
//         const data = doc.data();
//         return {
//           id: doc.id,
//           userId: data['userId'],
//           hash: data['hash'],
//           from: data['from'],
//           to: data['to'],
//           amount: data['amount'],
//           timestamp: data['timestamp'],
//           status: data['status'],
//           gasUsed: data['gasUsed'] || '',
//           gasPrice: data['gasPrice'] || ''
//         } as TransactionData;
//       });
//     } catch (error) {
//       console.error('Error getting pending transactions:', error);
//       return [];
//     }
//   }
  

//   async updateTransactionStatus(hash: string, status: 'confirmed' | 'failed', gasUsed?: string): Promise<void> {
//     try {
//       console.log(`Transaction ${hash} updated to status: ${status}`);
//     } catch (error) {
//       console.error('Error updating transaction status:', error);
//       throw new Error('Error al actualizar el estado de la transacción');
//     }
//   }

//   async getTransactionsPage(
//     userId: string,
//     pageSize: number,
//     startAfterTimestamp?: number
//   ): Promise<{ transactions: TransactionData[]; lastTimestamp: number | null }> {
//     const allTx = await this.getUserTransactions(userId);
//     const sorted = allTx.sort((a, b) => b.timestamp - a.timestamp);

//     let startIndex = 0;
//     if (startAfterTimestamp) {
//       startIndex = sorted.findIndex(tx => tx.timestamp < startAfterTimestamp);
//       if (startIndex === -1) startIndex = sorted.length; // no más elementos
//     }

//     const page = sorted.slice(startIndex, startIndex + pageSize);
//     const lastTimestamp = page.length ? page[page.length - 1].timestamp : null;

//     return { transactions: page, lastTimestamp };
//   }

// }