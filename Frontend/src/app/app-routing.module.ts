import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OrderpizzaComponent } from './orderpizza/orderpizza.component';
import { HomeComponent } from './home/home.component';
import { BuildpizzaComponent } from './buildpizza/buildpizza.component';
import { ShoppingcartComponent } from './shoppingcart/shoppingcart.component';
import { CheckoutComponent } from './checkout/checkout.component';

const routes: Routes = [
  { path: '', component:HomeComponent },
  {path: 'home',component:HomeComponent},
  {path:'orderpizza',component:OrderpizzaComponent},
  {path:'buildpizza',component:BuildpizzaComponent},
  {path:'cart',component:ShoppingcartComponent},
  {path:'checkout',component:CheckoutComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
