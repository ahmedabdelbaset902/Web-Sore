import { Routes } from '@angular/router';
import { Home } from './Components/home/home';
import { Product } from './Components/product/product';
import { AboutUS } from './Components/about-us/about-us';
import { Notfound } from './Components/notfound/notfound';
import { ProductDetails } from './Components/product-details/product-details';
import { cart } from './Components/cart/cart';

export const routes: Routes = [
    {
        path: '', pathMatch: 'full', redirectTo: 'Home'
    },
    { path: 'Home', component: Home },
    { path: 'Products', component: Product },
    { path: 'DetailProducts/:id', component: ProductDetails },
    { path: 'AboutUs', component: AboutUS },
    { path: 'Cart', component: cart },

    { path: '**', component: Notfound },


];
