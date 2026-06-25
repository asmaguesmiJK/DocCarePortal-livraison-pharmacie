import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { LivraisonPharmacie } from '../Entity/LivraisonPharmacie.Entity';
import { Livreur } from '../Entity/Livreur.Entity';
import { CrudServiceService } from '../service/crud.service.service';
import { forkJoin } from 'rxjs';
@Component({
  selector: 'app-espace-livreur',
  templateUrl: './espace-livreur.component.html',
  styleUrls: ['./espace-livreur.component.css']
})
export class EspaceLivreurComponent {
livreur: Livreur | null = null;
  livraisons: LivraisonPharmacie[] = [];

  message: string = '';
  loading: boolean = false;

  // Filtrage
  filtreActuel: string = 'TOUS';
  searchTerm: string = '';

  // Navigation
  activeView: 'DASHBOARD' | 'PROFILE' = 'DASHBOARD';

  // Profile Form
  userForm!: FormGroup;
  showPassword: boolean = false;
  userType: string = 'livreur';
  userData: any = {};

  constructor(
    private crudService: CrudServiceService,
    private router: Router,
    private fb: FormBuilder
  ) { }

  ngOnInit(): void {
    this.livreur = this.crudService.userDetailsLivreur();

    if (!this.livreur || !this.livreur.id || this.livreur.etat !== true) {
      this.router.navigate(['/login-livraison']);
      return;
    }

    this.userData = this.livreur;
    this.initForm();
    this.chargerLivraisons();
  }

chargerLivraisons(): void {
  if (!this.livreur?.id) return;

  forkJoin([
    this.crudService.getLivraisonsByLivreur(this.livreur.id),
    this.crudService.getLivraisonsDisponibles()
  ]).subscribe({
    next: (results: any[][]) => {
      const mesLivraisons: any[] = results[0] || [];
      const disponibles: any[] = results[1] || [];
      const ids = new Set(mesLivraisons.map((l: any) => l.id));
      const nouvelles = disponibles.filter((l: any) => !ids.has(l.id));
      this.livraisons = [...mesLivraisons, ...nouvelles];
      this.loading = false;
      console.log("Total livraisons:", this.livraisons.length);
    },
    error: (err) => console.error(err)
  });
}

  changerStatut(livraison: LivraisonPharmacie, statut: string, prix?: string): void {
    if (!livraison.id) return;

    // Si un prix est fourni, on l'enregistre d'abord (si différent du prix actuel)
    const nouveauPrix = prix ? parseFloat(prix) : NaN;
    
    if (!isNaN(nouveauPrix) && nouveauPrix !== livraison.prixLivraison) {
      this.crudService.updatePrixLivraison(livraison.id, nouveauPrix).subscribe({
        next: (updatedWithPrix) => {
          livraison.prixLivraison = updatedWithPrix.prixLivraison;
          this.executeStatutChange(livraison, statut);
        },
        error: (err) => {
          console.error(err);
          // On continue quand même le changement de statut
          this.executeStatutChange(livraison, statut);
        }
      });
    } else {
      this.executeStatutChange(livraison, statut);
    }
  }

  private executeStatutChange(livraison: LivraisonPharmacie, statut: string): void {
    this.crudService.changerStatutLivraison(livraison.id!, statut).subscribe({
      next: (updatedLivraison) => {
        livraison.statut = updatedLivraison.statut;
        livraison.dateLivraison = updatedLivraison.dateLivraison;
        alert('Mission mise à jour avec succès');
      },
      error: (err) => {
        console.error(err);
        alert('Erreur lors du changement de statut');
      }
    });
  }

  updatePrix(livraison: LivraisonPharmacie, prix: string): void {
    const nouveauPrix = parseFloat(prix);
    if (isNaN(nouveauPrix) || !livraison.id) {
      alert('Veuillez saisir un prix valide');
      return;
    }

    this.crudService.updatePrixLivraison(livraison.id, nouveauPrix).subscribe({
      next: (updatedLivraison) => {
        livraison.prixLivraison = updatedLivraison.prixLivraison;
        alert('Prix de livraison mis à jour');
      },
      error: (err) => {
        console.error(err);
        alert('Erreur lors de la mise à jour du prix');
      }
    });
  }

 logout(): void {
  this.crudService.logoutLivreur();
  this.router.navigate(['/login-livreur']); // ✅ était '/login-livraison' → corrigé
}

  // Méthodes de filtrage
  filtrer(statut: string): void {
    this.filtreActuel = statut;
  }

  switchView(view: 'DASHBOARD' | 'PROFILE'): void {
    this.activeView = view;
  }
getLivraisonsFiltrees(): LivraisonPharmacie[] {
  let filtered = this.livraisons;

  if (this.filtreActuel !== 'TOUS') {
    filtered = filtered.filter(l => l.statut === this.filtreActuel);
  }

  if (this.searchTerm.trim()) {
    const term = this.searchTerm.toLowerCase();
    filtered = filtered.filter(l =>
      l.patient?.nom?.toLowerCase().includes(term) ||
      l.patient?.prenom?.toLowerCase().includes(term) ||
      l.adresseLivraison?.toLowerCase().includes(term)
    );
  }

  return filtered;
}

  get totalDeliveries(): number { return this.livraisons.length; }
 get pendingDeliveries(): number {
  return this.livraisons.filter(l =>
    l.statut === 'ASSIGNEE' || l.statut === 'EN_COURS' || l.statut === 'EN_ATTENTE'
  ).length;
}
  get completedDeliveries(): number { return this.livraisons.filter(l => l.statut === 'LIVREE').length; }

  getBadgeClass(statut?: string): string {
    switch (statut) {
      case 'ASSIGNEE': return 'badge status-assignee';
      case 'EN_COURS': return 'badge status-en_cours';
      case 'LIVREE': return 'badge status-livree';
      case 'ANNULEE': return 'badge status-annulee';
      default: return 'badge bg-secondary';
    }
  }

  initForm() {
    this.userForm = this.fb.group({
      nom: [this.userData?.nom || '', Validators.required],
      prenom: [this.userData?.prenom || '', Validators.required],
      email: [this.userData?.email || '', [Validators.required, Validators.email]],
      telephone: [this.userData?.telephone || ''],
      region: [this.userData?.region || ''],
      adresse: [this.userData?.adresse || ''],
      password: [''] 
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  updateProfile() {
    if (this.userForm.valid) {
      this.loading = true;
      const updatedData = { ...this.userData, ...this.userForm.value };
      
      // Simulation d'une mise à jour réussie
      setTimeout(() => {
        this.userData = updatedData;
        this.livreur = updatedData;
        this.loading = false;
        alert('Profil mis à jour avec succès');
      }, 1000);
    }
  }
  accepter(id: number) {
  this.crudService.accepterLivraison(id).subscribe({
    next: () => {
      alert("Livraison acceptée");
      this.chargerLivraisons();
    }
  });
}

refuser(id: number) {
  this.crudService.refuserLivraison(id).subscribe({
    next: () => {
      alert("Livraison refusée");
      this.chargerLivraisons();
    }
  });
}
}

