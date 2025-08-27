export interface Transaction {
  id: string;
  from: string;
  to: string;
  amount: string; // ETH como string para ethers.js
  timestamp: number;
}
