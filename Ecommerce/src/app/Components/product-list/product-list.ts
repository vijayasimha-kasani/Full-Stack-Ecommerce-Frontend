import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../common/product';
import { Productservice } from '../../services/productservice';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
// Update the import path to match the actual location and filename of your Cart service
import { Cart } from '../../services/cart';
import { CartItem } from '../../common/cart-item';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule,RouterModule,NgbModule],
  templateUrl: './product-list-grid.html',
  //templateUrl: './product-list-table.html',
  //templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList {
  products: Product[] = [];
  currentCategoryId: number=1;
  previousCategoryId: number=1;
  searchMode: boolean = false;

  //new properties for pagination
  thePageNumber: number = 1;
  thePageSize: number = 5;
  theTotalElements: number = 0; 

  previousKeyword: string = "";

  constructor(private productService:Productservice,
              private cartService: Cart,
              private route:ActivatedRoute
              
  ) {
    // Subscribe to the route parameters to get the category ID
    this.route.params.subscribe(()=> {
      this.listProducts();
    })
  }
  listProducts() {
    this.searchMode= this.route.snapshot.paramMap.has('keyword');
    if(this.searchMode){
      this.handleSearchProducts();
    } else {
      this.handleListProducts();
    }
  }
  handleSearchProducts() {
    const keyword: string = this.route.snapshot.paramMap.get('keyword')!;

    //if we have a different keyword than previous
    //then set thePageNumber to 1
    if(this.previousKeyword != keyword){ 
      this.thePageNumber = 1;
    }
    this.previousKeyword = keyword;

    console.log(`keyword=${keyword},thePageNumber=${this.thePageNumber}`);

    //now search for the products using keyword
    this.productService.searchProductsPaginate(this.thePageNumber-1,
                                               this.thePageSize,
                                               keyword).subscribe(this.processResult() );

    this.productService.searchProducts(keyword).subscribe(
      data => {
        console.log('Search results:', data);
        this.products = data;
      }
    );
  }
  
  changePageSize(arg0: string) {
    this.thePageSize = +arg0;
    this.thePageNumber = 1;
    this.listProducts();
  }
  handleListProducts() {
    //check if "id" parameter exists in the route
    const hasCategoryId:boolean = this.route.snapshot.paramMap.has('id');

    if(hasCategoryId){
      //get the "id" parameter. convert it to a number
      this.currentCategoryId = +this.route.snapshot.paramMap.get('id')!;
    }
    else{
      // if no category id ,defaults to the 1
      this.currentCategoryId = 1;
    }

    //
    //check if we have a different category than previous
    //Note: Angular will reuse a component if it is currently being viewed
    //

    //if we have a different category id than previous
    //then set thePageNumber back to 1
    if(this.previousCategoryId != this.currentCategoryId){
      this.thePageNumber = 1;
    }
    this.previousCategoryId = this.currentCategoryId;


    console.log(`currentCategoryId=${this.currentCategoryId},thePageNumber=${this.thePageNumber}`);
    

    this.productService.getProductListPaginate(this.thePageNumber-1,
                                               this.thePageSize,
                                               this.currentCategoryId)
                                               .subscribe(
                                                this.processResult()
                                               );
  }
  processResult() {
    return (data: any) => {
      this.products = data._embedded.products;
      this.thePageNumber = data.page.number + 1;
      this.thePageSize = data.page.size;
      this.theTotalElements = data.page.totalElements;
    };
  }
  addToCart(theProduct: Product) {
    const theCartItem = new CartItem(theProduct);

    //add to cart
    this.cartService.addToCart(theCartItem);
  }
}