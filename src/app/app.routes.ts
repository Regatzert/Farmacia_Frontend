import { Routes } from '@angular/router';
import { DashboardLayout } from './layout/dashboard-layout/dashboard-layout';
import { Dashboard } from './modules/dashboard/dashboard/dashboard';
import { Pos } from './modules/pos/pos/pos';
import { ProductList } from './modules/products/product-list/product-list';
import { ProductForm } from './modules/products/product-form/product-form';

export const routes: Routes = [
{
    path: '',
    component: DashboardLayout,

    children: [

      {
        path: '',
        component: Dashboard
      },

      {
        path: 'products',
        component: ProductList
      },

 

      {
        path: 'pos',
        component: Pos
      },

      {
        path:'products/new',
        component: ProductForm
    }

    ]
  }

];
