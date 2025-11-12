import { CartItem } from "./cart-item";

export class OrderItem {
    imageUrl:string | undefined ;
    unitPrice:number | undefined ;
    quantity:number | undefined ;
    productId:number | undefined ;      
    constructor(cartitem:CartItem){
        this.imageUrl = cartitem.imageUrl;
        this.unitPrice = cartitem.unitPrice;
        this.quantity = cartitem.quantity;
        this.productId = cartitem.id;
    }
}
