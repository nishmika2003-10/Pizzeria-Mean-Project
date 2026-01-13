import { Injectable } from '@angular/core';
import{HttpClient} from '@angular/common/http'
import { map } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class OrderService {
  
  pizza = {
  id: 0,
  type: '',
  name: '',
  price: 0,
  image: '',
  description: '',
  ingredients: [
    {
      id: '',
      iname: ''
    }
  ],
  topping: [
    {
      id: '',
      tname: '',
      price: 0
    }
  ]
};

pizzas:any[]=[];
url='http://localhost:3000/api/pizza';
  constructor(private http:HttpClient) { }

  getpizza(){
   return this.http.get<any[]>(this.url).pipe(
    map(res => res.map(p => ({
      id: p.id,
      type: p.type,
      name: p.name,
      price: p.price,
      image: p.image,
      description: p.description,
      ingredients: p.ingredients.map((i: { id: any; iname: any; }) => ({ id: i.id, iname: i.iname })),
      topping: p.topping.map((t: { id: any; tname: any; price: any; }) => ({ id: t.id, tname: t.tname, price: t.price }))
    })))
  );
  }
}
