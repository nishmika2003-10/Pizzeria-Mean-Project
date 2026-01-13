import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-orderpizza',
  templateUrl: './orderpizza.component.html',
  styleUrls: ['./orderpizza.component.css']
})
export class OrderpizzaComponent implements OnInit {

  pizzas: any[] = [];

  constructor(
    private http: HttpClient,
    public cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadPizza();
  }

  loadPizza() {
    this.http.get<any[]>('http://localhost:3000/api/pizza')
      .subscribe(
        res => this.pizzas = res,
        err => console.error('Failed to load pizzas', err)
      );
  }

addToCart(pizza: any) {
 if (this.isInCart(pizza)) {
    this.cartService.removeItem(pizza.id, 'pizza');
  } else {
    this.cartService.addPizza(pizza);
  }
}


  isInCart(pizza: any): boolean {
    return this.cartService.getItems()
      .some(i => i.id === pizza.id && i.type === 'pizza');
  }

  getIngredients(pizza: any): string {
    return pizza.ingredients?.map((i: any) => i.iname).join(', ');
  }

  getToppings(pizza: any): string {
    return pizza.topping?.map((t: any) => t.tname).join(', ');
  }
}
