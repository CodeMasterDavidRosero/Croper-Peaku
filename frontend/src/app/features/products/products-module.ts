import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProductsRoutingModule } from './products-routing-module';
import { Products } from './products';
import { SharedModule } from '../../shared/shared-module';
import { ProductsStore } from './products.store';

@NgModule({
  declarations: [Products],
  imports: [CommonModule, SharedModule, ProductsRoutingModule],
  providers: [ProductsStore],
})
export class ProductsModule {}
