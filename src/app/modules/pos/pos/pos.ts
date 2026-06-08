import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Product {
  id: number;
  code: string;
  barcode: string;
  qrCode: string;
  name: string;
  stock: number;
  price: number;
}

interface CartItem{
  product:Product;
  quantity:number;
}

@Component({
  selector: 'app-pos',
  imports: [CommonModule, FormsModule],
  templateUrl: './pos.html',
  styleUrl: './pos.css',
})
export class Pos {

  searchText='';
  manualCode = '';
  barcodeInput = '';
  qrInput = '';

  products: Product[] = [
  {
    id: 1,
    code: 'MED-0001',
    barcode: '7501234567890',
    qrCode: 'QR-PARA-500',
    name: 'Paracetamol 500mg',
    stock: 50,
    price: 2.50
  },
  {
    id: 2,
    code: 'MED-0002',
    barcode: '7501234567891',
    qrCode: 'QR-IBU-400',
    name: 'Ibuprofeno 400mg',
    stock: 40,
    price: 3.80
  },
  {
    id: 3,
    code: 'MED-0003',
    barcode: '7501234567892',
    qrCode: 'QR-AMOX-500',
    name: 'Amoxicilina',
    stock: 30,
    price: 6.50
  }
];

  cart:CartItem[]=[];

  get filteredProducts(){
    return this.products.filter(
      p=>p.name.toLowerCase()
      .includes(this.searchText.toLowerCase())
    )
  }

addToCart(product: Product) {

  const existingItem = this.cart.find(
    item => item.product.id === product.id
  );

  if (existingItem) {

    if (existingItem.quantity >= product.stock) {

      alert('Stock insuficiente');

      return;
    }

    existingItem.quantity++;

    return;
  }

  this.cart.push({
    product,
    quantity: 1
  });

}

  increase(item:CartItem){
    item.quantity++;
  }

  decrease(item:CartItem){
    if(item.quantity===1){
      this.remove(item);
      return;
    }
      item.quantity--;
  }

  remove(item:CartItem){
    this.cart=this.cart.filter(
      c=>c.product.id!==item.product.id
    );
  }

   get subtotal(){

    return this.cart.reduce(
      (acc,item)=>
      acc+(item.product.price*item.quantity),
      0
    );

  }

  get igv() {

  const discountAmount =
    this.subtotal *
    (this.discount / 100);

  return (
    this.subtotal -
    discountAmount
  ) * 0.18;

}

 get total() {

  const subtotal = this.subtotal;

  const discountAmount =
    subtotal * (this.discount / 100);

  const igv =
    (subtotal - discountAmount) * 0.18;

  return subtotal - discountAmount + igv;

}

  clients = [
  {
    id: 1,
    document: '12345678',
    name: 'Juan Pérez'
  },
  {
    id: 2,
    document: '87654321',
    name: 'María López'
  }
];

selectedClient: any = null;

paymentMethods = [
  'EFECTIVO',
  'YAPE',
  'PLIN',
  'TARJETA',
  'TRANSFERENCIA'
];

selectedPaymentMethod = 'EFECTIVO';

discount = 0;

processSale() {

  const sale = {

    client: this.selectedClient,

    paymentMethod:
      this.selectedPaymentMethod,

    products: this.cart,

    subtotal: this.subtotal,

    discount: this.discount,

    igv: this.igv,

    total: this.total

  };

  console.log(sale);

  alert('Venta procesada');
}

findProduct(identifier: string) {

  const product = this.products.find(
    p =>
      p.code.toUpperCase() === identifier.toUpperCase() ||
      p.barcode === identifier ||
      p.qrCode.toUpperCase() === identifier.toUpperCase()
  );

  if (product) {

    this.addToCart(product);

  } else {

    alert('Producto no encontrado');

  }

}

searchByCode() {

  this.findProduct(this.manualCode);

  this.manualCode = '';

}

scanBarcode() {

  this.findProduct(this.barcodeInput);

  this.barcodeInput = '';

}

scanQr() {

  this.findProduct(this.qrInput);

  this.qrInput = '';

}

}
