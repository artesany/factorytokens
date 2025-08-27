import { Transaction } from '../transaction.model';

export interface TransactionPage {
  transactions: Transaction[];
  lastTimestamp?: number;
}

export function paginateTransactions(
  allTransactions: Transaction[],
  limit = 10,
  lastTimestamp?: number
): TransactionPage {
  let filtered = allTransactions;

  if (lastTimestamp) {
    filtered = filtered.filter(tx => tx.timestamp < lastTimestamp);
  }

  const pageTransactions = filtered
    .sort((a, b) => b.timestamp - a.timestamp)
    .slice(0, limit);

  const newLastTimestamp = pageTransactions.length
    ? pageTransactions[pageTransactions.length - 1].timestamp
    : undefined;

  return {
    transactions: pageTransactions,
    lastTimestamp: newLastTimestamp
  };
}
