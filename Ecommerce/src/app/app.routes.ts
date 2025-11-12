import { Routes } from '@angular/router';
import { ProductList } from './Components/product-list/product-list';
import { provideRouter } from '@angular/router';
import { ProductDetails } from './Components/product-details/product-details';
import { CartDetails } from './Components/cart-details/cart-details';
import { Checkout } from './Components/checkout/checkout';



export const routes: Routes = [
    {
        path:'checkout', component: Checkout
    },
    {
        path:'cart-details', component: CartDetails
    },
    {
        path:'products/:id', component: ProductDetails
    },
    {
        path:'search/:keyword', component: ProductList
    },
    {
        path:'category/:id', component: ProductList
    },
    {
        path:'category', component: ProductList
    },
    {
        path:'products', component:ProductList
    },
    {
        path:'', redirectTo:'/products', pathMatch:'full'
    },
    {
        path:'**', redirectTo:'/products', pathMatch:'full'
    }
];
