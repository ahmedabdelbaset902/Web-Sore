import { Injectable } from '@angular/core';
import { Iproudct } from '../models/iproudct';

@Injectable({
  providedIn: 'root',
})

export class StaticPrd {
  products: Iproudct[];

  constructor() {

    this.products = [
      {
        id: 1,
        name: 'asus laptop',
        price: 30000,
        quantity: 1,
        imgUrl: 'https://www.asus.com/media/Odin/Websites/global/Series/9.png',
        description: 'A high-performance laptop suitable for gaming and professional work.',
        category: { id: 1, name: 'Laptops' },
        images: [
          'https://www.asus.com/media/Odin/Websites/global/Series/9.png',
          'https://m.media-amazon.com/images/I/71R0OmtAcGL._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/61f+xiV9BtL._AC_SL1500_.jpg'
        ]
      },
      {
        id: 2,
        name: 'dell laptop',
        price: 25000,
        quantity: 15,
        imgUrl:
          'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/page/portfolio/laptop-promo-module-dell.png?fmt=png-alpha&wid=600&hei=400',
        description: 'A reliable laptop with excellent build quality and performance.',
        category: { id: 1, name: 'Laptops' },
        images: [
          'https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/page/portfolio/laptop-promo-module-dell.png?fmt=png-alpha&wid=600&hei=400',
          'https://m.media-amazon.com/images/I/81zhN-eqkAL._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/71h81laCrQL._AC_SL1500_.jpg'
        ]
      },
      {
        id: 3,
        name: 'hp laptop',
        price: 28000,
        quantity: 8,
        imgUrl:
          'https://i5.walmartimages.com/seo/HP-15-6-inch-HD-Windows-Laptop-Intel-Processor-N200-4GB-RAM-128GB-UFS-Moonlight-Blue_dc3079d7-80a5-4010-8fbc-4d397f96351f.b9d2bf6db8d7a800728cc795db09e911.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF',
        description: 'A versatile laptop designed for both work and entertainment.',
        category: { id: 1, name: 'Laptops' },
        images: [
          'https://i5.walmartimages.com/seo/HP-15-6-inch-HD-Windows-Laptop-Intel-Processor-N200-4GB-RAM-128GB-UFS-Moonlight-Blue_dc3079d7-80a5-4010-8fbc-4d397f96351f.b9d2bf6db8d7a800728cc795db09e911.jpeg?odnHeight=768&odnWidth=768&odnBg=FFFFFF',
          'https://m.media-amazon.com/images/I/71qM8QfQD7L._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/81X%2B6OvaYgL._AC_SL1500_.jpg'
        ]
      },
      {
        id: 4,
        name: 'lenovo laptop',
        price: 27000,
        quantity: 2,
        imgUrl: 'https://egyptlaptop.com/images/detailed/59/Lenovo_V15_G3_IAP.webp',
        description: 'A lightweight laptop with powerful features for business users.',
        category: { id: 1, name: 'Laptops' },
        images: [
          'https://egyptlaptop.com/images/detailed/59/Lenovo_V15_G3_IAP.webp',
          'https://m.media-amazon.com/images/I/71R1VbU7tJL._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/71e0rK4F29L._AC_SL1500_.jpg'
        ]
      },
      {
        id: 5,
        name: 'acer laptop',
        price: 22000,
        quantity: 20,
        imgUrl:
          'https://2b.com.eg/media/catalog/product/cache/661473ab953cdcdf4c3b607144109b90/a/s/aspire-1.jpg',
        description: 'A budget-friendly laptop with solid performance for everyday tasks.',
        category: { id: 1, name: 'Laptops' },
        images: [
          'https://2b.com.eg/media/catalog/product/cache/661473ab953cdcdf4c3b607144109b90/a/s/aspire-1.jpg',
          'https://2b.com.eg/media/catalog/product/cache/661473ab953cdcdf4c3b607144109b90/a/s/aspire-2.jpg',
          'https://2b.com.eg/media/catalog/product/cache/661473ab953cdcdf4c3b607144109b90/a/s/aspire-3.jpg'
        ]
      },
      {
        id: 6,
        name: 'msi laptop',
        price: 32000,
        quantity: 0,
        imgUrl: 'assets/images/600.png',
        description: 'A gaming laptop with high-end specifications for an immersive experience.',
        category: { id: 1, name: 'Laptops' },
        images: [
          'assets/images/600.png',
          'https://m.media-amazon.com/images/I/81d7hsN5bYL._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/71kzZr59eSL._AC_SL1500_.jpg'
        ]
      },
      {
        id: 7,
        name: 'Apple mac mini',
        price: 45000,
        quantity: 7,
        imgUrl:
          'https://assets.pawnamerica.com/ProductImages/23123027049/aa2e4532-4c4d-493f-b203-48ac180c5aa2.jpg',
        description: 'Apple MacBook Pro with M1 chip for exceptional performance and battery life.',
        category: { id: 2, name: 'Desktops' },
        images: [
          'https://assets.pawnamerica.com/ProductImages/23123027049/aa2e4532-4c4d-493f-b203-48ac180c5aa2.jpg',
          'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mac-mini-back-202310?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1692792089128',
          'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mac-mini-top-202310?wid=1200&hei=630&fmt=jpeg&qlt=95&.v=1692792089128'
        ]
      },
      {
        id: 8,
        name: 'ipad',
        price: 20000,
        quantity: 18,
        imgUrl:
          'https://eshop.vodafone.com.eg/ecommerce/api/asset/content/Space%20Gray.png?contextRequest=%7B%22forceCatalogForFetch%22:false,%22forceFilterByCatalogIncludeInheritance%22:false,%22forceCatalogExcludeInheritance%22:false,%22applicationId%22:%2201H5FECVAV4YWT0NGQKXEN1T51%22,%22tenantId%22:%225DF1363059675161A85F576D%22%7D',
        description: 'Apple iPad with A13 Bionic chip for smooth performance and vibrant display.',
        category: { id: 3, name: 'Tablets' },
        images: [
          'https://eshop.vodafone.com.eg/ecommerce/api/asset/content/Space%20Gray.png?contextRequest=%7B%22forceCatalogForFetch%22:false,%22forceFilterByCatalogIncludeInheritance%22:false,%22forceCatalogExcludeInheritance%22:false,%22applicationId%22:%2201H5FECVAV4YWT0NGQKXEN1T51%22,%22tenantId%22:%225DF1363059675161A85F576D%22%7D',
          'https://m.media-amazon.com/images/I/61-oDJa2zIL._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/71DvV8qmhEL._AC_SL1500_.jpg'
        ]
      },
      {
        id: 9,
        name: 'iphone',
        price: 35000,
        quantity: 14,
        imgUrl: 'https://miamicenters.com/wp-content/uploads/2025/11/iphone-natural-tatimum-1.png',
        description: 'Apple iPhone 13 Pro with advanced camera system and powerful performance.',
        category: { id: 4, name: 'Phones' },
        images: [
          'https://miamicenters.com/wp-content/uploads/2025/11/iphone-natural-tatimum-1.png',
          'https://m.media-amazon.com/images/I/61L5EDx9qWL._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/71xM4-3T2HL._AC_SL1500_.jpg'
        ]
      },
      {
        id: 10,
        name: 'samsung galaxy',
        price: 30000,
        quantity: 16,
        imgUrl:
          'https://compuscience.com.eg/17898-pdt_771/samsung-galaxy-a05s-6gb-ram-128gb-black.jpg',
        description: 'Samsung Galaxy S22 with stunning display and versatile camera features.',
        category: { id: 4, name: 'Phones' },
        images: [
          'https://compuscience.com.eg/17898-pdt_771/samsung-galaxy-a05s-6gb-ram-128gb-black.jpg',
          'https://m.media-amazon.com/images/I/71wXyLqq6-L._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/61F6KbZ7Y2L._AC_SL1500_.jpg'
        ]
      },
      {
        id: 11,
        name: 'google pixel',
        price: 28000,
        quantity: 9,
        imgUrl:
          'https://lh3.googleusercontent.com/tj4SW73b7OsidTNijXYIDwbhufBRp_CO4v1oGbuVMeRtsEdDvyiZFM7tnRyci-j1bEeAe_8Eektt2Aq5_6AL0YkgOX92PmQtAA=s0',
        description: 'Google Pixel 6a with excellent camera capabilities and clean Android experience.',
        category: { id: 4, name: 'Phones' },
        images: [
          'https://lh3.googleusercontent.com/tj4SW73b7OsidTNijXYIDwbhufBRp_CO4v1oGbuVMeRtsEdDvyiZFM7tnRyci-j1bEeAe_8Eektt2Aq5_6AL0YkgOX92PmQtAA=s0',
          'https://m.media-amazon.com/images/I/71ydGcBqCML._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/61y7gTQcecL._AC_SL1500_.jpg'
        ]
      },
      {
        id: 12,
        name: 'oneplus',
        price: 27000,
        quantity: 11,
        imgUrl:
          'https://image01-in.oneplus.net/media/202511/06/f96761005541e8715f92bda23561aa89.png?x-amz-process=image/format,webp/quality,Q_80',
        description: 'OnePlus with fast performance and smooth user interface.',
        category: { id: 4, name: 'Phones' },
        images: [
          'https://image01-in.oneplus.net/media/202511/06/f96761005541e8715f92bda23561aa89.png?x-amz-process=image/format,webp/quality,Q_80',
          'https://m.media-amazon.com/images/I/61h4pKhB5-L._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/71gNQXYh6XL._AC_SL1500_.jpg'
        ]
      },
      {
        id: 13,
        name: 'surface pro',
        price: 40000,
        quantity: 6,
        imgUrl:
          'https://img01.huaweifile.com/sg/ms/eg/pms/uomcdn/EG_B2B2C/pms/202411/gbom/6942103131721/800_800_5E0C5BD6400DA204308E90ED25EE7665mp.png',
        description: 'Microsoft Surface Pro 8 with versatile design and powerful performance.',
        category: { id: 3, name: 'Tablets' },
        images: [
          'https://img01.huaweifile.com/sg/ms/eg/pms/uomcdn/EG_B2B2C/pms/202411/gbom/6942103131721/800_800_5E0C5BD6400DA204308E90ED25EE7665mp.png',
          'https://m.media-amazon.com/images/I/71sKwXG9yOL._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/61n1Y44NYBL._AC_SL1500_.jpg'
        ]
      },
      {
        id: 14,
        name: 'galaxy tab',
        price: 22000,
        quantity: 13,
        imgUrl:
          'https://districtelectricals.co.uk/media/catalog/product/cache/74410db72e85939a8d768a8330b94249/s/m/sm-t225_grey_1.jpg',
        description: 'Samsung Galaxy Tab S8 with vibrant display and robust performance.',
        category: { id: 3, name: 'Tablets' },
        images: [
          'https://districtelectricals.co.uk/media/catalog/product/cache/74410db72e85939a8d768a8330b94249/s/m/sm-t225_grey_1.jpg',
          'https://m.media-amazon.com/images/I/71d3OdRfGQL._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/61k4v5yKfDL._AC_SL1500_.jpg'
        ]
      },
      {
        id: 15,
        name: 'lenovo tab',
        price: 18000,
        quantity: 17,
        imgUrl:
          'https://tejarra-media.s3.amazonaws.com/132620/conversions/medialibraryaINSLN-card-card.jpg',
        description: 'Lenovo Tab M10 with solid performance and user-friendly features.',
        category: { id: 3, name: 'Tablets' },
        images: [
          'https://tejarra-media.s3.amazonaws.com/132620/conversions/medialibraryaINSLN-card-card.jpg',
          'https://m.media-amazon.com/images/I/71Y5i4N3eML._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/61rXW1fqU9L._AC_SL1500_.jpg'
        ]
      },
      {
        id: 16,
        name: 'amazon fire',
        price: 15000,
        quantity: 19,
        imgUrl: 'https://i.ebayimg.com/images/g/opUAAOSwa~BYTIud/s-l1200.jpg',
        description: 'Amazon Fire HD 10 with affordable price and decent performance.',
        category: { id: 3, name: 'Tablets' },
        images: [
          'https://i.ebayimg.com/images/g/opUAAOSwa~BYTIud/s-l1200.jpg',
          'https://m.media-amazon.com/images/I/71+GJZEmc6L._AC_SL1500_.jpg',
          'https://m.media-amazon.com/images/I/61OzPjrqVPL._AC_SL1500_.jpg'
        ]
      }];
  }


  getAllProducts(): Iproudct[] {
    return this.products
  }
  getProductsById(id: number): Iproudct | null {
    let foundedPrd = this.products.find(p => p.id == id)
    return foundedPrd ? foundedPrd : null;
  }
  getProductsByCatId(CatId: number): Iproudct[] {
    return this.products.filter(prd => prd.category.id == CatId)



  }



}
