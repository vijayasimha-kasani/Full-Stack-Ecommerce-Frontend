import { Component } from '@angular/core';
import { Cart } from '../../services/cart';
import { CommonModule } from '@angular/common';
import { CartDetails } from '../cart-details/cart-details';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart-status',
  imports: [CommonModule,RouterModule],
  templateUrl: './cart-status.html',
  styleUrl: './cart-status.css'
})
export class CartStatus {
    totalPrice: number = 0.00;
    totalQuantity: number = 0;

    constructor(private cartService:Cart) { }
    ngOnInit() {
      this.updateCartStatus();
    }
  updateCartStatus() {
    //subscribe to the cart totalPrice
    this.cartService.totalPrice.subscribe(
      data => this.totalPrice = data
    );

    //subscribe to the cart totalQuantity
    this.cartService.totalQuantity.subscribe(
      data => this.totalQuantity = data
    );
  }
}
