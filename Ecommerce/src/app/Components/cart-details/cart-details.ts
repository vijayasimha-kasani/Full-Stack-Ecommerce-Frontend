import { Component, Pipe } from '@angular/core';
import { Cart } from '../../services/cart';
import { CartItem } from '../../common/cart-item';
import { pipe } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Checkout } from '../checkout/checkout';

@Component({
  selector: 'app-cart-details',
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './cart-details.html',
  styleUrl: './cart-details.css'
})
export class CartDetails {
  cartItems:CartItem[] = [];
  totalPrice:number = 0;
  totalQuantity:number = 0;
  constructor(private cartService:Cart) { }
  ngOnInit() {
    this.listCartDetails();
  }
  listCartDetails() {
    //get a handle to the cart items
    this.cartItems = this.cartService.cartItems;

    //subscribe to the cart totalPrice
    this.cartService.totalPrice.subscribe(
      data => this.totalPrice = data
    );

    //subscribe to the cart totalQuantity
    this.cartService.totalQuantity.subscribe(
      data => this.totalQuantity = data
    );

    //compute cart total price and total quantity
    this.cartService.computeCartTotals();

    console.log("got all cart items");
  }
  increaseQuantity(theCartItem:CartItem){
    this.cartService.addToCart(theCartItem);
  }
  decreaseQuantity(theCartItem:CartItem){
    this.cartService.decreaseQuantity(theCartItem);
  }  
  remove(theCartItem:CartItem){
    this.cartService.remove(theCartItem);
  }
}
