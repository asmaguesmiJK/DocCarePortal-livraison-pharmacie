import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CrudServiceService } from '../service/crud.service.service';

@Component({
  selector: 'app-login-livreur',
  templateUrl: './login-livreur.component.html',
  styleUrls: ['./login-livreur.component.css']
})
export class LoginLivreurComponent {
  email: string = '';
  password: string = '';
  message: string = '';

  constructor(
    private crudService: CrudServiceService,
    private router: Router
  ) {}

  login(): void {
    if (!this.email || !this.password) {
      this.message = 'Veuillez saisir email et mot de passe';
      return;
    }

    this.crudService.loginLivreur(this.email, this.password).subscribe({
      next: (res: any) => {
        // ← backend retourne { token, livreur }
        const livreur = res.livreur ?? res;

        if (livreur && livreur.etat === true) {
          this.crudService.saveLivreur(livreur);
          if (res.token) {
            localStorage.setItem('token', res.token);
          }
          this.router.navigate(['/espace-livreur']);
        } else {
          this.message = "Votre compte est en attente d'activation par l'administrateur.";
        }
      },
      error: (err) => {
        console.error(err);
        if (err.status === 401) {
          this.message = 'Mot de passe incorrect';
        } else if (err.status === 404) {
          this.message = 'Email introuvable';
        } else if (err.status === 403) {
          this.message = "Votre compte est désactivé";
        } else {
          this.message = 'Email ou mot de passe incorrect';
        }
      }
    });
  }
}