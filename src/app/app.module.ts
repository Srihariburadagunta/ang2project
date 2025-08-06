import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './commoncomponents/navbar/navbar.component';
import { FooterComponent } from './commoncomponents/footer/footer.component';
import { HomeComponent } from './navigatingcomponents/home/home.component';
import { ProductsComponent } from './navigatingcomponents/products/products.component';
import { ContactusComponent } from './navigatingcomponents/contactus/contactus.component';
import { AboutusComponent } from './navigatingcomponents/aboutus/aboutus.component';
import { SigninComponent } from './navigatingcomponents/signin/signin.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    HomeComponent,
    ProductsComponent,
    ContactusComponent,
    AboutusComponent,
    SigninComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
