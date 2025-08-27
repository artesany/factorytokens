// // shorten-hash.pipe.ts
// import { Pipe, PipeTransform } from '@angular/core';

// @Pipe({
//   name: 'shortenHash',
//   standalone: true
// })
// export class ShortenHashPipe implements PipeTransform {
//   transform(value: string | null | undefined, length: number = 8): string {
//     if (!value) return '';
//     if (value.length <= length * 2) return value;
    
//     if (value.startsWith('0x') && value.length === 42) {
//       return `${value.substring(0, length + 2)}...${value.substring(value.length - length)}`;
//     }
    
//     return `${value.substring(0, length)}...${value.substring(value.length - length)}`;
//   }
// }