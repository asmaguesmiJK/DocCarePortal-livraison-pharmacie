import { Injectable } from '@angular/core';
import { Livreur } from '../Entity/Livreur.Entity';
import { Observable } from 'rxjs';
import { LivraisonPharmacie } from '../Entity/LivraisonPharmacie.Entity';
import { HttpClient, HttpParams } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CrudServiceService {

  private apiUrl = 'http://localhost:8081/api';

  constructor(private http: HttpClient) {}

  registerLivreur(livreur: Livreur): Observable<Livreur> {
    return this.http.post<Livreur>(
      `${this.apiUrl}/livreur/register`,
      livreur
    );
  }

loginLivreur(email: string, password: string): Observable<any> {
  const params = new HttpParams()
    .set('email', email)
    .set('password', password);

  return this.http.post<any>(
    `${this.apiUrl}/livreur/login`,
    null,
    { params }
  );
}

  saveLivreur(livreur: Livreur): void {
    localStorage.setItem('livreur', JSON.stringify(livreur));
  }

  userDetailsLivreur(): Livreur | null {
    const data = localStorage.getItem('livreur');
    return data ? JSON.parse(data) : null;
  }

logoutLivreur(): void {
  localStorage.removeItem('livreur');
}

getLivraisonsByLivreur(livreurId: number): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/livraison-pharmacie/livreur/${livreurId}`);
}

getLivraisonsDisponibles(): Observable<any[]> {
  return this.http.get<any[]>(`${this.apiUrl}/livraison-pharmacie/disponibles`);
}

  changerStatutLivraison(
    livraisonId: number,
    statut: string
  ): Observable<LivraisonPharmacie> {
    const params = new HttpParams()
      .set('livraisonId', livraisonId.toString())
      .set('statut', statut);

    return this.http.put<LivraisonPharmacie>(
      `${this.apiUrl}/livraison-pharmacie/changer-statut`,
      null,
      { params }
    );
  }

  updatePrixLivraison(
    livraisonId: number,
    prixLivraison: number
  ): Observable<LivraisonPharmacie> {
    const params = new HttpParams()
      .set('livraisonId', livraisonId.toString())
      .set('prixLivraison', prixLivraison.toString());

    return this.http.put<LivraisonPharmacie>(
      `${this.apiUrl}/livraison-pharmacie/update-prix-livraison`,
      null,
      { params }
    );
  }
// ✅ CORRECT - pointe vers /livreur/accepter (pas /livraison-pharmacie)
accepterLivraison(id: number): Observable<any> {
  return this.http.put(
    `${this.apiUrl}/livreur/accepter?livraisonId=${id}`,
    {}
  );
}

// ✅ CORRECT - pointe vers /livreur/refuser
refuserLivraison(id: number): Observable<any> {
  return this.http.put(
    `${this.apiUrl}/livreur/refuser?livraisonId=${id}`,
    {}
  );
}

// ✅ terminer reste sous /livraison-pharmacie (c'est le pharmacien qui l'appelle)
terminerLivraison(livraisonId: number): Observable<any> {
  return this.http.put(
    `${this.apiUrl}/livraison-pharmacie/terminer?livraisonId=${livraisonId}`,
    {}
  );
}
}
