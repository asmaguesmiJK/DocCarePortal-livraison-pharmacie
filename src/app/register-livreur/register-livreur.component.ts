import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Livreur } from '../Entity/Livreur.Entity';
import { CrudServiceService } from '../service/crud.service.service';

@Component({
  selector: 'app-register-livreur',
  templateUrl: './register-livreur.component.html',
  styleUrls: ['./register-livreur.component.css']
})
export class RegisterLivreurComponent {
  livreur: Livreur = new Livreur();
  message: string = '';

  constructor(
    private crudService: CrudServiceService,
    private router: Router
  ) {}

  register(): void {
    if (!this.livreur.nom || !this.livreur.prenom ||
        !this.livreur.email || !this.livreur.password) {
      this.message = 'Veuillez remplir tous les champs obligatoires';
      return;
    }

    this.crudService.registerLivreur(this.livreur).subscribe({
      next: () => {
        alert('Compte créé ! En attente d\'activation par l\'administrateur.');
        this.router.navigate(['/login-livraison']);
      },
      error: (err) => {
        console.error(err);
        if (err.status === 409) {
          this.message = 'Un compte avec cet email existe déjà';
        } else {
          this.message = err?.error?.message || 'Erreur lors de la création du compte';
        }
      }
    });
  }
}