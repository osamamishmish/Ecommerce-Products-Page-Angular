import { Routes } from '@angular/router';
import { Home } from './Components/home/home';
import { About } from './Components/about/about';
import { Products } from './Components/products/products';
import { Contact } from './Components/contact/contact';
import { Cart } from './Components/cart/cart';
import { Productdetails } from './Components/productdetails/productdetails';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'home',
   component:Home
  },
  {
    path: 'products',
    component:Products
  },
  {
    path: 'about',
    component:About
  },
  {
    path: 'contact',
    component:Contact
  },
  {
    path: 'cart',
    component: Cart
  },
{
  path: 'details/:id',
  component: Productdetails
},
  {
    path: '**',
    redirectTo: 'home'
  }
];
