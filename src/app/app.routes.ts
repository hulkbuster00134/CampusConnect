import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ProductDetails } from './pages/product-details/product-details';
import { Events } from './pages/events/events';
import { About } from './pages/about/about';
import { Contact } from './pages/contact/contact';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'events', component: Events },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: 'product/:id', component: ProductDetails },
  { path: '**', redirectTo: '' }
];
