import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-product-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {

   productForm: FormGroup;

  selectedImage?: File;

  constructor(
    private fb: FormBuilder
  ) {

    this.productForm = this.fb.group({

      code: ['', Validators.required],

      barcode: [''],

      name: ['', Validators.required],

      activeIngredient: [''],

      purchasePrice: [
        0,
        Validators.required
      ],

      salePrice: [
        0,
        Validators.required
      ],

      stock: [
        0,
        Validators.required
      ],

      minimumStock: [
        0,
        Validators.required
      ],

      batch: [''],

      expirationDate: ['']

    });

  }

  onFileSelected(event: any) {

    this.selectedImage =
      event.target.files[0];

  }

  saveProduct() {

    if(this.productForm.invalid){

      this.productForm.markAllAsTouched();

      return;
    }

    console.log(
      this.productForm.value
    );

    alert(
      'Producto registrado correctamente'
    );

  }
  
}
