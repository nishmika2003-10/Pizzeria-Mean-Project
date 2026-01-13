import { Component } from '@angular/core';
import { BuildService } from '../build.service';
import { CartService } from '../cart.service';
@Component({
  selector: 'app-buildpizza',
  templateUrl: './buildpizza.component.html',
  styleUrls: ['./buildpizza.component.css']
})
export class BuildpizzaComponent {
ingredients: any[] = [];
  totalCost: number = 0;

  constructor(private se: BuildService,private cart: CartService) {}

  ngOnInit(): void {
    this.loadIngredients();
  }

  loadIngredients() {
    this.se.getIngredients().subscribe(res => {
      this.ingredients = res.map(i => ({
        ...i,
        selected: false   
      }));
    });
}

toggleIngredient(ingredient: any) {
  ingredient.selected = !ingredient.selected;

  if (ingredient.selected) {
    this.totalCost += ingredient.price;
    this.cart.addIngredient(ingredient); 
  } else {
    this.totalCost -= ingredient.price;
    this.cart.removeItem(ingredient.id, 'ingredient'); 
  }
}

}
