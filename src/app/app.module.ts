import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginLivreurComponent } from './login-livreur/login-livreur.component';

import { EspaceLivreurComponent } from './espace-livreur/espace-livreur.component';
import { RegisterLivreurComponent } from './register-livreur/register-livreur.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { HttpClientModule } from '@angular/common/http';
@NgModule({
  declarations: [
    AppComponent,
    LoginLivreurComponent,

   
    EspaceLivreurComponent,
    RegisterLivreurComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
