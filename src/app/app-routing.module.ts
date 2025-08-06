import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './navigatingcomponents/home/home.component';
import { AboutusComponent } from './navigatingcomponents/aboutus/aboutus.component';
import { ContactusComponent } from './navigatingcomponents/contactus/contactus.component';
import { ProductsComponent } from './navigatingcomponents/products/products.component';
import { SigninComponent } from './navigatingcomponents/signin/signin.component';

const routes: Routes = [
  {
    path:'',component:HomeComponent
  },
  {
    path:'aboutus',component:AboutusComponent
  },
  {
    path:'contactus',component:ContactusComponent
  },
  {
    path:'products',component:ProductsComponent
  },
  {
    path:'signin',component:SigninComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
