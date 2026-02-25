import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { DashboardComponent } from './features/dashboard/dashboard/dashboard.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component.ts/main-layout.component';
import { About } from './features/about/about';
import { ProductList } from './features/products/pages/products-list/products-list';
import { OrdersList } from './features/orders/pages/orders-list/orders-list';
import { ProductForm } from './features/products/pages/product-form/product-form';
import { OrderForm } from './features/orders/pages/order-form/order-form';
import { EditOrder } from './features/orders/pages/edit-order/edit-order';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'about', component: About },
      {
        path: 'products',
        children: [
          { path: '', component: ProductList },
          { path: 'new', component: ProductForm },
        ]
      },
      {
        path: 'orders',
        children: [
          { path: '', component: OrdersList },
          { path: 'new', component: OrderForm },
          { path: ':id/edit', component: EditOrder }
        ]
      },
      { path: '**', redirectTo: 'dashboard' }
    ],
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
];
