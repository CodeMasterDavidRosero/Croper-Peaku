import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { Product } from '../../shared/models/product.model';
import { ProductService } from '../../core/services/product.service';

export interface ProductState {
  items: Product[];
  total: number;
  pageIndex: number;
  pageSize: number;
  loading: boolean;
  error?: string | null;
  editing?: Product | null;
}

const INITIAL_STATE: ProductState = {
  items: [],
  total: 0,
  pageIndex: 0,
  pageSize: 5,
  loading: false,
  error: null,
  editing: null,
};

@Injectable()
export class ProductsStore {
  private readonly state = new BehaviorSubject<ProductState>(INITIAL_STATE);
  readonly state$: Observable<ProductState> = this.state.asObservable();

  constructor(private readonly products: ProductService) {}

  load(pageIndex = 0, pageSize = this.state.value.pageSize): void {
    this.patch({ loading: true, pageIndex, pageSize, error: null });
    this.products
      .getProducts(pageIndex, pageSize)
      .pipe(finalize(() => this.patch({ loading: false })))
      .subscribe({
        next: res => this.patch({ items: res.items, total: res.total }),
        error: () => this.patch({ error: 'No se pudieron cargar los productos' }),
      });
  }

  setEditing(product: Product | null): void {
    this.patch({ editing: product });
  }

  create(product: Product): void {
    this.patch({ loading: true, error: null });
    this.products
      .createProduct(product)
      .pipe(finalize(() => this.patch({ loading: false })))
      .subscribe({
        next: created => {
          this.patch({
            items: [created, ...this.state.value.items],
            total: this.state.value.total + 1,
            editing: null,
          });
        },
        error: () => this.patch({ error: 'No se pudo crear el producto' }),
      });
  }

  update(id: string, product: Partial<Product>): void {
    this.patch({ loading: true, error: null });
    this.products
      .updateProduct(id, product)
      .pipe(finalize(() => this.patch({ loading: false })))
      .subscribe({
        next: updated => {
          const items = this.state.value.items.map(p => (p.id === id ? updated : p));
          this.patch({ items, editing: null });
        },
        error: () => this.patch({ error: 'No se pudo actualizar el producto' }),
      });
  }

  delete(id: string): void {
    this.patch({ loading: true, error: null });
    this.products
      .deleteProduct(id)
      .pipe(finalize(() => this.patch({ loading: false })))
      .subscribe({
        next: () => {
          const items = this.state.value.items.filter(p => p.id !== id);
          this.patch({ items, total: Math.max(0, this.state.value.total - 1) });
        },
        error: () => this.patch({ error: 'No se pudo eliminar el producto' }),
      });
  }

  private patch(partial: Partial<ProductState>): void {
    this.state.next({ ...this.state.value, ...partial });
  }
}

