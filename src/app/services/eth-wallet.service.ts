// // eth-wallet.service.ts
// import { Injectable, signal, computed } from '@angular/core';
// import { BrowserProvider, ethers, JsonRpcSigner } from 'ethers';

// export interface WalletState {
//   isConnected: boolean;
//   address: string | null;
//   balance: string;
//   provider: BrowserProvider | null;
//   signer: JsonRpcSigner | null;
// }

// @Injectable({ providedIn: 'root' })
// export class EthWalletService {
//   private _state = signal<WalletState>({
//     isConnected: false,
//     address: null,
//     balance: '0',
//     provider: null,
//     signer: null
//   });

//   public state = this._state.asReadonly();
//   public isConnected = computed(() => this._state().isConnected);
//   public address = computed(() => this._state().address);
//   public balance = computed(() => this._state().balance);
//   public provider = computed(() => this._state().provider);
//   public signer = computed(() => this._state().signer);

//   constructor() {
//     this.initializeProvider();
//   }

//   private initializeProvider() {
//     if (typeof window !== 'undefined' && typeof (window as any).ethereum !== 'undefined') {
//       const provider = new BrowserProvider((window as any).ethereum);
//       this._state.update(state => ({ ...state, provider }));
//       this.checkInitialConnection();
//     }
//   }

//   private async checkInitialConnection() {
//     try {
//       const provider = this._state().provider;
//       if (!provider) return;

//       const accounts = await provider.send('eth_accounts', []);
//       if (accounts.length > 0) {
//         await this.setupWallet(accounts[0]);
//       }
//     } catch (error) {
//       console.error('Error checking initial connection:', error);
//     }
//   }

//   async connectWallet(): Promise<string> {
//     try {
//       const provider = this._state().provider;
//       if (!provider) {
//         throw new Error('MetaMask no está instalada o no disponible');
//       }

//       const accounts: string[] = await provider.send('eth_requestAccounts', []);
//       if (accounts.length === 0) {
//         throw new Error('No se obtuvo ninguna cuenta de MetaMask');
//       }

//       await this.setupWallet(accounts[0]);
//       return accounts[0];

//     } catch (error: any) {
//       console.error('Error connecting wallet:', error);
//       throw new Error(error.message || 'Error desconocido al conectar la wallet');
//     }
//   }

//   private async setupWallet(address: string) {
//     const provider = this._state().provider;
//     if (!provider) return;

//     try {
//       const signer = await provider.getSigner();
//       const balance = await provider.getBalance(address);
//       const balanceInEth = ethers.formatEther(balance);

//       this._state.update(state => ({
//         ...state,
//         isConnected: true,
//         address,
//         balance: balanceInEth,
//         signer
//       }));

//       this.setupEventListeners();

//     } catch (error) {
//       console.error('Error setting up wallet:', error);
//       throw new Error('Error al configurar la wallet');
//     }
//   }

//   private setupEventListeners() {
//     if (typeof (window as any).ethereum !== 'undefined') {
//       (window as any).ethereum.on('accountsChanged', (accounts: string[]) => {
//         if (accounts.length === 0) {
//           this.disconnectWallet();
//         } else {
//           this.setupWallet(accounts[0]);
//         }
//       });

//       (window as any).ethereum.on('chainChanged', () => {
//         window.location.reload();
//       });
//     }
//   }

//   disconnectWallet() {
//     this._state.set({
//       isConnected: false,
//       address: null,
//       balance: '0',
//       provider: this._state().provider,
//       signer: null
//     });
//   }

//   async getBalance(address: string): Promise<string> {
//     const provider = this._state().provider;
//     if (!provider) throw new Error('Provider no inicializado');

//     try {
//       const balance = await provider.getBalance(address);
//       return ethers.formatEther(balance);
//     } catch (error) {
//       console.error('Error getting balance:', error);
//       throw new Error('Error al obtener el balance');
//     }
//   }

//   async refreshBalance() {
//     const address = this._state().address;
//     if (!address) return;

//     try {
//       const balance = await this.getBalance(address);
//       this._state.update(state => ({ ...state, balance }));
//     } catch (error) {
//       console.error('Error refreshing balance:', error);
//     }
//   }

//   async sendEth(to: string, amount: string): Promise<ethers.TransactionResponse> {
//     const signer = this._state().signer;
//     if (!signer) throw new Error('Wallet no conectada');

//     try {
//       const tx = await signer.sendTransaction({
//         to,
//         value: ethers.parseEther(amount)
//       });

//       return tx;
//     } catch (error: any) {
//       console.error('Error sending ETH:', error);
//       throw new Error(error.message || 'Error al enviar ETH');
//     }
//   }

//   async estimateGas(to: string, amount: string): Promise<bigint> {
//     const signer = this._state().signer;
//     if (!signer) throw new Error('Wallet no conectada');

//     try {
//       const estimatedGas = await signer.estimateGas({
//         to,
//         value: ethers.parseEther(amount)
//       });

//       return estimatedGas;
//     } catch (error: any) {
//       console.error('Error estimating gas:', error);
//       throw new Error(error.message || 'Error al estimar gas');
//     }
//   }

//   async getGasPrice(): Promise<bigint> {
//     const provider = this._state().provider;
//     if (!provider) throw new Error('Provider no inicializado');

//     try {
//       const feeData = await provider.getFeeData();
//       return feeData.gasPrice || BigInt(0);
//     } catch (error: any) {
//       console.error('Error getting gas price:', error);
//       throw new Error(error.message || 'Error al obtener precio de gas');
//     }
//   }
// }