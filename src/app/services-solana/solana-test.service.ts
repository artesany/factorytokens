import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc } from '@angular/fire/firestore';

@Injectable({
  providedIn: 'root',
})
export class SolanaTestService {
  constructor(private firestore: Firestore) {}

  async crearDocumentoPrueba() {
    try {
      const colRef = collection(this.firestore, 'trans-solana');
      const docRef = await addDoc(colRef, {
        from: 'test-from',
        to: 'test-to',
        amount: 0.01,
        signature: 'test-signature',
        timestamp: Date.now(),
      });
      console.log('Documento de prueba creado con ID:', docRef.id);
      alert('Documento de prueba creado exitosamente!');
    } catch (err) {
      console.error('Error creando documento de prueba:', err);
      alert('Error creando documento de prueba: ' + (err instanceof Error ? err.message : err));
    }
  }
}
