import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PageEvent } from '@angular/material/paginator';
import { Observable } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { Product } from '../../shared/models/product.model';
import { ProductState, ProductsStore } from './products.store';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrls: ['./products.scss'],
})
export class Products implements OnInit {
  vm$!: Observable<ProductState>;
  form!: FormGroup;
  dialogMode: 'create' | 'edit' | 'view' = 'create';
  @ViewChild('productDialog') productDialog!: TemplateRef<unknown>;

  constructor(
    private readonly store: ProductsStore,
    private readonly fb: FormBuilder,
    private readonly snack: MatSnackBar,
    private readonly auth: AuthService,
    private readonly router: Router,
    private readonly dialog: MatDialog,
  ) {
    this.vm$ = this.store.state$;
  }

  ngOnInit(): void {
    this.form = this.fb.group({
      id: [''],
      name: ['', [Validators.required, Validators.maxLength(80)]],
      price: [0, [Validators.required, Validators.min(0)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      description: ['', [Validators.maxLength(240)]],
    });
    this.store.load();
  }

  get nameCtrl() {
    return this.form.get('name');
  }

  get priceCtrl() {
    return this.form.get('price');
  }

  get stockCtrl() {
    return this.form.get('stock');
  }

  openCreate(): void {
    this.dialogMode = 'create';
    this.form.reset({ price: 0, stock: 0 });
    this.form.enable();
    this.openDialog();
  }

  openEdit(product: Product): void {
    this.dialogMode = 'edit';
    this.form.enable();
    this.form.patchValue(product);
    this.openDialog();
  }

  openView(product: Product): void {
    this.dialogMode = 'view';
    this.form.patchValue(product);
    this.form.disable();
    this.openDialog();
  }

  submit(): void {
    if (this.form.invalid || this.dialogMode === 'view') {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.value as Product;
    if (value.id) {
      this.store.update(value.id, value);
      this.snack.open('Producto actualizado', 'OK', { duration: 2000 });
    } else {
      this.store.create(value);
      this.snack.open('Producto creado', 'OK', { duration: 2000 });
    }
    this.dialog.closeAll();
    this.form.reset({ price: 0, stock: 0 });
  }

  delete(product: Product): void {
    if (!product.id) return;
    if (confirm(`¿Eliminar ${product.name}?`)) {
      this.store.delete(product.id);
      this.snack.open('Producto eliminado', 'OK', { duration: 2000 });
    }
  }

  pageChange(event: PageEvent): void {
    this.store.load(event.pageIndex, event.pageSize);
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  private openDialog(): void {
    this.dialog.open(this.productDialog, {
      width: '720px',
      maxWidth: '90vw',
      panelClass: 'product-dialog',
    });
  }
}


