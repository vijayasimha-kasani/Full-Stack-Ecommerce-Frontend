import { Component } from '@angular/core';
import { Product } from '../../common/product';
import { Productservice } from '../../services/productservice';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Cart } from '../../services/cart';
import { CartItem } from '../../common/cart-item';

@Component({
  selector: 'app-product-details',
  imports: [RouterModule,CommonModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {
    product !:Product;
    constructor(private productService:Productservice,
                private cartService: Cart,
                private route:ActivatedRoute
    ) {}
    ngOnInit() {
        this.route.paramMap.subscribe(() => {
            this.handleProductDetails();
        });
    }
  handleProductDetails() {
    //get the "id" param string. convert string to a number using the "+" symbol
    const theProductId: number = +this.route.snapshot.paramMap.get('id')!;
    this.productService.getProduct(theProductId).subscribe(
      data => {
        this.product = data;
      }
    )
  }
  addToCart() {
    const  theCartItem = new CartItem(this.product);
    this.cartService.addToCart(theCartItem);
    
  }
}
