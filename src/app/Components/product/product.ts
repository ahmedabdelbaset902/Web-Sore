import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { Iproudct } from '../../models/iproudct';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ICategory } from '../../models/icategory';
import { HighlightCard } from '../../directives/highlight-card';
import { StaticPrd } from '../../Services/static-prd';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, FormsModule, HighlightCard, RouterModule],
  templateUrl: './product.html',
  styleUrls: ['./product.css'],
})
export class Product implements OnChanges {

  products: Iproudct[];
  @Input() recievedCatID: number = 0;
  totalOrderPrice: number = 0;
  selectedCategoryId: number = 0;
  @Output() onTotalPriceChanced: EventEmitter<number>
  //1- define event


  constructor(private _StaticPrd: StaticPrd, private router: Router) {

    this.products = this._StaticPrd.getAllProducts();

    this.onTotalPriceChanced = new EventEmitter<number>();
  }
  ngOnChanges() {
    this.filteredProducts
  }
  // Method to handle buying a product
  buy(count: string, price: number, available: number) {
    const qty = Number(count);
    if (qty > 0 && qty <= available) {
      this.totalOrderPrice += qty * price;
      //2- fire event
      this.onTotalPriceChanced.emit(this.totalOrderPrice)
    }
  }

  // trackBy function to optimize ngFor rendering
  trackItem(index: number, item: Iproudct): number {
    return item.id;
  }


  get filteredProducts() {
    return this.products.filter(
      (p) =>
        p.quantity !== 0 &&
        (this.recievedCatID === 0 || p.category.id === this.recievedCatID)
    );
  }
  NavigateToDetails(id: number) {
    this.router.navigateByUrl(`/DetailProducts/${id}`);
  }



}
