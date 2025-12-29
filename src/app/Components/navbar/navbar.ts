import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive } from "@angular/router";

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class Navbar {
  searchTerm: string = '';
  selectedCategoryId: number = 1;

  categories = [
    { id: 1, name: 'Laptops' },
    { id: 2, name: 'Desktops' },
    { id: 3, name: 'Tablets' },
    { id: 4, name: 'Phones' }
  ];

  onSearch(event: Event) {
    event.preventDefault();
    console.log('Search term:', this.searchTerm);
    console.log('Selected Category ID:', this.selectedCategoryId);
    // هنا ممكن تعمل فلترة للمنتجات حسب searchTerm و selectedCategoryId
  }
}
