// import { Pipe, PipeTransform } from '@angular/core';
// import { ethers } from 'ethers';

// @Pipe({ name: 'weiToEth', standalone: true })
// export class WeiToEthPipe implements PipeTransform {
//   transform(value: bigint | null, decimals: number = 4): string {
//     if (!value) return '0 ETH';
//     const eth = ethers.formatEther(value);
//     const dotIndex = eth.indexOf('.');
//     if (dotIndex === -1) return `${eth} ETH`;
//     return `${eth.slice(0, dotIndex + 1 + decimals)} ETH`;
//   }
// }
