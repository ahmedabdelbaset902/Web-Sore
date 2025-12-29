import { Component, OnInit, EventEmitter, Output } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StaticPrd } from '../../Services/static-prd';
import { Iproudct } from '../../models/iproudct';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-details.html',
  styleUrls: ['./product-details.css'],
})
export class ProductDetails implements OnInit {
  CurrentId: number = 0;
  product: Iproudct | null = null;
  selectedImage: string = '';
  relatedProducts: Iproudct[] = [];
  totalOrderPrice: number = 0;

  @Output() onTotalPriceChanced: EventEmitter<number> = new EventEmitter<number>();

  constructor(private _activatedRoute: ActivatedRoute, private staticprd: StaticPrd) { }

  ngOnInit(): void {
    this.CurrentId = Number(this._activatedRoute.snapshot.paramMap.get('id'));
    this.product = this.staticprd.getProductsById(this.CurrentId);

    if (this.product) {
      // تعيين الصورة الافتراضية
      this.selectedImage = this.product.images && this.product.images.length > 0
        ? this.product.images[0]
        : this.product.imgUrl;

      // Related Products
      this.updateRelatedProducts();
    }
  }

  // اختيار صورة للعرض
  selectImage(img: string) {
    this.selectedImage = img;
  }

  // إضافة للشراء
  buy(count: string, price: number, available: number) {
    const qty = Number(count);
    if (qty > 0 && qty <= available) {
      this.totalOrderPrice += qty * price;
      this.onTotalPriceChanced.emit(this.totalOrderPrice);
      alert(`تم شراء ${qty} وحدة. المجموع: EGP ${qty * price}`);
    } else {
      alert('الكمية غير متاحة');
    }
  }

  // إضافة إلى الكارت
  addToCart(qty: number) {
    console.log('Added to cart:', qty);
    alert(`${qty} units added to cart`);
  }

  // اختيار منتج من Related Products
  selectProduct(prod: Iproudct) {
    this.product = prod;
    this.selectedImage = prod.images && prod.images.length > 0 ? prod.images[0] : prod.imgUrl;
    this.updateRelatedProducts();
  }

  // تحديث Related Products
  updateRelatedProducts() {
    if (!this.product) return;

    this.relatedProducts = this.staticprd.products
      .filter(p => p.category.id === this.product!.category.id && p.id !== this.product!.id)
      .slice(0, 4);
  }
}

