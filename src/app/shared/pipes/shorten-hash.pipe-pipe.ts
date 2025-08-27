import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'shortenHash',
  standalone: true
})
export class ShortenHashPipe implements PipeTransform {
  transform(value: string | null, length: number = 6): string {
    if (!value) return '';
    
    if (value.length <= length * 2) return value;
    
    return `${value.substring(0, length)}...${value.substring(value.length - length)}`;
  }
}
