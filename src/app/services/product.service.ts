import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { Product } from '../model/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products! :Product[];
  constructor() {
      this.products  = [
    {id:1,name:"Computer",price:6500},
    {id:2,name:"Printer",price:3600},
    {id:3,name:"Smart Phone",price:1400}
  ];
   }
   getAllProducts() : Observable<Product[]>{
    let rnd = Math.random();
    if(rnd < 0.5 ) return throwError(()=>new Error("Montassar Bessghaier"));
    else return of(this.products);
   }
   deleteProduct(id:number):Observable<boolean>{
    this.products = this.products.filter(p=>p.id!=id);
    return of(true);
  }
}
