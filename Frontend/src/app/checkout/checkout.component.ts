import { Component, OnInit } from '@angular/core';
import { CartService } from '../cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {

  items: any[] = [];
  pizzaTotal = 0;
  ingredientsTotal = 0;
  total = 0;

  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.items = this.cartService.getItems();
    this.calculateTotal();

    if (this.items.length === 0) {
      this.router.navigate(['/cart']);
    }
  }

  calculateTotal() {
    this.pizzaTotal = this.items
      .filter(i => i.type === 'pizza')
      .reduce((sum, i) => sum + i.total, 0);

    this.ingredientsTotal = this.items
      .filter(i => i.type === 'ingredient')
      .reduce((sum, i) => sum + i.total, 0);

    this.total = this.pizzaTotal + this.ingredientsTotal;
  }

  placeOrder() {
    alert('✅ Order placed successfully!');
    this.cartService.clearCart();
    this.router.navigate(['/']);
  }
}
