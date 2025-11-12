import { Component, OnInit } from '@angular/core';
import { ProductCategory } from '../../common/product-category';
import { Productservice } from '../../services/productservice';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-category-menu',
  imports: [RouterModule,CommonModule],
  templateUrl: './product-category-menu.html',
  styleUrl: './product-category-menu.css'
})
export class ProductCategoryMenu implements OnInit {
    productCategories: ProductCategory[] = [];
    constructor(private productService : Productservice) {
    }
    ngOnInit() {
        this.listProductCategories();
    }
  listProductCategories() {
    this.productService.getProductCategories().subscribe(
      data => {
        this.productCategories = data;
      }
    );
  }

}
