import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Iproudct } from '../../models/iproudct';
import { StaticPrd } from '../../Services/static-prd';
import { CartItem } from '../../models/cart-item';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css'],
})
export class cart {
  cartItems: CartItem[] = [];
  relatedProducts: Iproudct[] = [];

  constructor(private staticprd: StaticPrd) {
    this.updateRelatedProducts();
  }

  // إضافة منتج للعربة
  addToCart(product: Iproudct, qty: number) {
    const found = this.cartItems.find(ci => ci.product.id === product.id);
    if (found) {
      if (found.quantity + qty <= product.quantity) {
        found.quantity += qty;
      } else {
        found.quantity = product.quantity;
      }
    } else {
      this.cartItems.push({ product, quantity: qty });
    }
    this.updateRelatedProducts();
  }

  // تحديث الكمية
  updateQuantity(item: CartItem, delta: number) {
    const newQty = item.quantity + delta;
    if (newQty > 0 && newQty <= item.product.quantity) {
      item.quantity = newQty;
    }
  }

  // حذف منتج من العربة
  removeItem(item: CartItem) {
    this.cartItems = this.cartItems.filter(ci => ci !== item);
    this.updateRelatedProducts();
  }

  // المجموع الكلي
  getSubtotal(): number {
    return this.cartItems.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }

  // Related Products: منتجات ليست موجودة في العربة
  updateRelatedProducts() {
    const inCartIds = this.cartItems.map(ci => ci.product.id);
    this.relatedProducts = this.staticprd.products
      .filter(p => !inCartIds.includes(p.id))
      .slice(0, 4); // أقصى 4 منتجات
  }
}

