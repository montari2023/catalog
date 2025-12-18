import { Component, OnInit } from '@angular/core';
import { ProductService } from '../services/product.service';
import { error } from 'console';
import { Product } from '../model/product.model';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

 products!:Array<Product>;
 errorMessage!:string;
  
  constructor(private productService:ProductService) { }
  
  ngOnInit(): void {
    this.productService.getAllProducts().subscribe(
     {
      next: (data) => {
         this.products = data;
      },
      error : (err)=> {
        this.errorMessage = err;
      }
     }
    ); 
  }
  DeleteHandleProduct(product:Product){
    this.productService.deleteProduct(product.id).subscribe({
      next : (data)=>{
        
      }
    })
  }

}
