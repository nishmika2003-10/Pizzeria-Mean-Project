import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CartService {

private cartItems: any[] = [];

  constructor(private http: HttpClient) {}

  addPizza(pizza: any) {
    this.addItem(pizza.id, 'pizza', pizza.name, pizza.price);
  }

  addIngredient(ingredient: any) {
    this.addItem(ingredient.id, 'ingredient', ingredient.iname || ingredient.tname, ingredient.price || 0);
  }

  private addItem(id: number, type: string, name: string, price: number) {
    const existing = this.cartItems.find(i => i.id === id && i.type === type);

    if (existing) {
      existing.qty++;
      existing.total = existing.price * existing.qty;
    } else {
      this.cartItems.push({ id, type, name, price, qty: 1, total: price });
    }
  }

  removeItem(id: number, type: string) {
    this.cartItems = this.cartItems.filter(i => !(i.id === id && i.type === type));
  }

  clearCart() {
    this.cartItems = [];
  }

  getItems() {
    return this.cartItems;
  }

  fetchCartDetails() {
    return this.http.post<any[]>('http://localhost:3000/api/cart/details', { items: this.cartItems });
  }


 
}
