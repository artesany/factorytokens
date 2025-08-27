import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { NgIf, NgFor, AsyncPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Auth, signInWithPopup, GoogleAuthProvider, signOut, user } from '@angular/fire/auth';
import { Firestore, collection, addDoc, collectionData, query, where } from '@angular/fire/firestore';
import { Observable, of, Subscription } from 'rxjs';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [
    MatCardModule, 
    MatButtonModule, 
    MatProgressSpinnerModule,
    NgIf, 
    NgFor, 
    AsyncPipe
  ],
  templateUrl: './inicio.html',
  styleUrl: './inicio.scss'
})
export class Inicio implements OnInit, OnDestroy {
  private auth = inject(Auth);
  private firestore = inject(Firestore);
  private authSubscription: Subscription | null = null;

  user: any = undefined;
  items$: Observable<any[] | null> = of(null);

  ngOnInit() {
    this.authSubscription = user(this.auth).subscribe(currentUser => {
      this.user = currentUser;
      if (currentUser) {
        this.loadItems();
      } else {
        this.items$ = of([]);
      }
    });
  }

  ngOnDestroy() {
    this.authSubscription?.unsubscribe();
  }

  async login() {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(this.auth, provider);
    } catch (error) {
      console.error('Error en login:', error);
    }
  }

  async logout() {
    try {
      await signOut(this.auth);
    } catch (error) {
      console.error('Error en logout:', error);
    }
  }

  async addItem() {
    if (!this.user) return;
    
    try {
      const itemsCollection = collection(this.firestore, 'items');
      await addDoc(itemsCollection, {
        name: 'Item ' + new Date().toLocaleTimeString(),
        uid: this.user.uid,
        createdAt: new Date()
      });
    } catch (error) {
      console.error('Error agregando item:', error);
    }
  }

  loadItems() {
    this.items$ = of(null);
    
    const itemsCollection = collection(this.firestore, 'items');
    const userItemsQuery = query(
      itemsCollection, 
      where('uid', '==', this.user.uid)
    );
    this.items$ = collectionData(userItemsQuery, { idField: 'id' });
  }

  // Método para formatear fechas de forma segura
  getFormattedDate(timestamp: any): string {
    try {
      // Si es un Timestamp de Firebase
      if (timestamp && typeof timestamp.toDate === 'function') {
        const date = timestamp.toDate();
        return date.toLocaleDateString('es-ES', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
      }
      
      // Si ya es una Date
      if (timestamp instanceof Date) {
        return timestamp.toLocaleDateString('es-ES', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
      }
      
      // Si es un string ISO (por si acaso)
      if (typeof timestamp === 'string') {
        const date = new Date(timestamp);
        if (!isNaN(date.getTime())) {
          return date.toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          });
        }
      }
      
      return 'Fecha inválida';
    } catch (error) {
      console.error('Error formateando fecha:', error);
      return 'Error en fecha';
    }
  }
}