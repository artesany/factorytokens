export interface WalletState {
  isConnected: boolean;
  address: string | null;
  balance: string;
  chainId: number | null;
  error: string | null;
  isLoading: boolean;
}

export interface WalletConnection {
  address: string;
  chainId: number;
  provider: any;
}

export const INITIAL_WALLET_STATE: WalletState = {
  isConnected: false,
  address: null,
  balance: '0',
  chainId: null,
  error: null,
  isLoading: false
};
