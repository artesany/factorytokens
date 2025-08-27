import { Injectable, signal, computed } from '@angular/core';
import { ethers, BrowserProvider, JsonRpcSigner } from 'ethers';
import { WalletState, WalletConnection, INITIAL_WALLET_STATE } from './wallet.model';

@Injectable({
  providedIn: 'root'
})
export class WalletService {
  private walletState = signal<WalletState>(INITIAL_WALLET_STATE);
  
  // Signals públicos
  public state = this.walletState.asReadonly();
  public isConnected = computed(() => this.walletState().isConnected);
  public address = computed(() => this.walletState().address);
  public balance = computed(() => this.walletState().balance);
  public error = computed(() => this.walletState().error);
  public isLoading = computed(() => this.walletState().isLoading);

  private provider: BrowserProvider | null = null;
  private signer: JsonRpcSigner | null = null;

  constructor() {
    this.initializeWalletListeners();
  }

  private initializeWalletListeners(): void {
    if (typeof window !== 'undefined' && window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts: string[]) => {
        this.handleAccountsChanged(accounts);
      });

      window.ethereum.on('chainChanged', (chainId: string) => {
        this.handleChainChanged(chainId);
      });

      window.ethereum.on('disconnect', () => {
        this.disconnect();
      });
    }
  }

  private async connectToMetaMask(): Promise<WalletConnection> {
    if (typeof window === 'undefined' || !window.ethereum) {
      throw new Error('MetaMask no está instalado');
    }

    // Detectar si es Phantom Wallet
    const isPhantom = this.detectPhantomWallet();
    if (isPhantom) {
      throw new Error('Phantom Wallet no está soportado. Por favor usa MetaMask');
    }

    // Solicitar conexión
    const accounts = await window.ethereum.request({
      method: 'eth_requestAccounts'
    });

    if (!accounts || accounts.length === 0) {
      throw new Error('No se pudo conectar a la wallet');
    }

    this.provider = new BrowserProvider(window.ethereum);
    this.signer = await this.provider.getSigner();
    
    const address = await this.signer.getAddress();
    const network = await this.provider.getNetwork();
    const chainId = Number(network.chainId);

    return { address, chainId, provider: this.provider };
  }

  private detectPhantomWallet(): boolean {
    if (typeof window === 'undefined') return false;
    
    // Phantom Wallet tiene propiedades específicas
    const ethereum = window.ethereum as any;
    return ethereum?.isPhantom || 
           ethereum?.isBraveWallet ||
           ethereum?.providers?.some((provider: any) => provider.isPhantom);
  }

  async connect(): Promise<void> {
    this.updateState({ isLoading: true, error: null });

    try {
      const connection = await this.connectToMetaMask();
      const balance = await this.getBalance(connection.address);

      this.updateState({
        isConnected: true,
        address: connection.address,
        balance,
        chainId: connection.chainId,
        isLoading: false,
        error: null
      });

    } catch (error: any) {
      this.updateState({
        isLoading: false,
        error: error.message || 'Error al conectar con MetaMask'
      });
      throw error;
    }
  }

  async disconnect(): Promise<void> {
    this.provider = null;
    this.signer = null;
    
    this.updateState(INITIAL_WALLET_STATE);
  }

  private async getBalance(address: string): Promise<string> {
    if (!this.provider) throw new Error('Provider no inicializado');

    const balance = await this.provider.getBalance(address);
    return ethers.formatEther(balance);
  }

  async sendEth(to: string, amount: string): Promise<any> {
    if (!this.signer || !this.address()) {
      throw new Error('Wallet no conectada');
    }

    try {
      const tx = await this.signer.sendTransaction({
        to,
        value: ethers.parseEther(amount)
      });

      // Esperar confirmación y actualizar balance automáticamente
      const receipt = await tx.wait();
      await this.refreshBalance();
      
      return receipt;
    } catch (error: any) {
      throw new Error(error.message || 'Error al enviar ETH');
    }
  }

  private async refreshBalance(): Promise<void> {
    if (this.address() && this.provider) {
      try {
        const balance = await this.getBalance(this.address()!);
        this.updateState({ balance });
      } catch (error) {
        console.error('Error refreshing balance:', error);
      }
    }
  }

  private handleAccountsChanged(accounts: string[]): void {
    if (accounts.length === 0) {
      this.disconnect();
    } else if (this.address() && accounts[0] !== this.address()) {
      this.updateState({ address: accounts[0] });
      this.refreshBalance();
    }
  }

  private handleChainChanged(chainId: string): void {
    this.updateState({ chainId: parseInt(chainId, 16) });
    this.refreshBalance();
  }

  private updateState(partialState: Partial<WalletState>): void {
    this.walletState.update(state => ({ ...state, ...partialState }));
  }

  // Método para verificar conexión existente al cargar la app
  async checkExistingConnection(): Promise<void> {
    if (typeof window !== 'undefined' && window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: 'eth_accounts'
        });

        if (accounts && accounts.length > 0) {
          await this.connect();
        }
      } catch (error) {
        console.warn('Error verificando conexión existente:', error);
      }
    }
  }
}

declare global {
  interface Window {
    ethereum?: any;
  }
}