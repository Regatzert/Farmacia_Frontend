import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, RouterModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  products = [

    {
      code:'MED001',
      name:'Paracetamol',
      stock:50,
      expiration:'2027-10-01',
      salePrice:2.50,
      active:true
    },

    {
      code:'MED002',
      name:'Ibuprofeno',
      stock:12,
      expiration:'2026-08-15',
      salePrice:3.80,
      active:true
    }

  ];
}
