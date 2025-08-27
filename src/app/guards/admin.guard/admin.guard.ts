// // guards/admin.guard.ts
// import { Injectable } from '@angular/core';
// import { CanActivate } from '@angular/router';
// import { EthWalletService } from '../../services/eth-wallet.service';

// @Injectable({ providedIn: 'root' })
// export class AdminGuard implements CanActivate {
//   constructor(private wallet: EthWalletService) {}

//   canActivate(): boolean {
//     // Aquí puedes poner la lógica para permitir solo a admins
//     // Por ejemplo, si tu walletAddress es uno específico
//     return this.wallet.signer ? true : false;
//   }
// }
    