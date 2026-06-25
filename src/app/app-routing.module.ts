import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterLivreurComponent } from './register-livreur/register-livreur.component';
import { LoginLivreurComponent } from './login-livreur/login-livreur.component';
import { EspaceLivreurComponent } from './espace-livreur/espace-livreur.component';

const routes: Routes = [
   { path: '', redirectTo: 'login-livreur', pathMatch: 'full' },
   { path: 'register-livreur', component: RegisterLivreurComponent },
   { path: 'login-livreur', component: LoginLivreurComponent },
   { path: 'espace-livreur', component: EspaceLivreurComponent },
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {

 }
