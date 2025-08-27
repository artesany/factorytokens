import { Component } from '@angular/core';
import{SolanaTestService}from '../../services-solana/solana-test.service'

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {

  constructor(private testService: SolanaTestService) {}

crearPrueba() {
  this.testService.crearDocumentoPrueba();
}


}
