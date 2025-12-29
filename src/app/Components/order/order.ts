import { AfterViewInit, Component, ViewChild } from '@angular/core';
import { ICategory } from '../../models/icategory';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Product } from "../product/product";
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [FormsModule, CommonModule, Product, RouterModule],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order implements AfterViewInit {
  categories: ICategory[];
  selectedCategoryId: number = 0;
  recivedTotalPrice: number = 0;

  @ViewChild(Product) prdComponentObj!: Product;

  constructor() {
    this.categories = [
      { id: 1, name: 'Laptops' },
      { id: 2, name: 'Desktops' },
      { id: 3, name: 'Tablets' },
      { id: 4, name: 'Phones' },
    ];
  }
  ngAfterViewInit(): void {
    console.log(this.prdComponentObj.products)
  }
  calcTotalPrice(top: number) {
    this.recivedTotalPrice = top
  }

}

