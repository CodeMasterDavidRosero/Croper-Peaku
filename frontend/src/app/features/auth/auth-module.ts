import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing-module';
import { Auth } from './auth';
import { SharedModule } from '../../shared/shared-module';

@NgModule({
  declarations: [Auth],
  imports: [CommonModule, SharedModule, AuthRoutingModule],
})
export class AuthModule {}
