import { Component } from '@angular/core';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-shoppingcart',
  templateUrl: './shoppingcart.component.html',
  styleUrls: ['./shoppingcart.component.css']
})
export class ShoppingcartComponent {
items: any[] = [];
  pizzaTotal = 0;
  ingredientsTotal = 0;
  total = 0;

  constructor(public cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  increaseQty(item: any) {
    item.qty++;
    item.total = item.price * item.qty;
    this.calculateTotal();
  }

  decreaseQty(item: any) {
    if (item.qty > 1) {
      item.qty--;
      item.total = item.price * item.qty;
      this.calculateTotal();
    }
  }

  loadCart() {
    this.cartService.fetchCartDetails().subscribe(res => {
      this.items = res;
      this.calculateTotal();
    });
  }

  calculateTotal() {
    this.pizzaTotal = this.items
      .filter(i => i.type === 'pizza')
      .reduce((sum, i) => sum + i.total, 0);

    this.ingredientsTotal = this.items
      .filter(i => i.type === 'ingredient')
      .reduce((sum, i) => sum + i.price, 0); 

    this.total = this.pizzaTotal + this.ingredientsTotal;
  }

  remove(item: any) {
    this.cartService.removeItem(item.id, item.type);
    this.loadCart();
  }

  clearCart() {
    this.cartService.clearCart();
    this.items = [];
    this.pizzaTotal = 0;
    this.ingredientsTotal = 0;
    this.total = 0;
  }

  
}
