import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { API_URL } from '../config/api.config';
import { Paginated, Product } from '../../shared/models/product.model';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class ProductService {
  constructor(private readonly http: HttpClient, private readonly auth: AuthService) {}

  getProducts(pageIndex = 0, pageSize = 10): Observable<Paginated<Product>> {
    const params = new HttpParams()
      .set('page', (pageIndex + 1).toString())
      .set('limit', pageSize.toString());

    return this.http.get<any>(`${API_URL}/products`, { ...this.withAuth(), params }).pipe(
      map(res => {
        const items =
          res?.items?.map(this.mapProduct) ??
          res?.data?.map(this.mapProduct) ??
          (Array.isArray(res) ? res.map(this.mapProduct) : []);

        const total =
          res?.meta?.totalItems ??
          res?.meta?.total ??
          res?.total ??
          res?.count ??
          items.length;

        return { items, total };
      }),
    );
  }

  createProduct(product: Product): Observable<Product> {
    const body = this.toPayload(product);
    return this.http
      .post<Product>(`${API_URL}/products`, body, this.withAuth())
      .pipe(map(this.mapProduct));
  }

  updateProduct(id: string, product: Partial<Product>): Observable<Product> {
    const body = this.toPayload(product);
    return this.http
      .patch<Product>(`${API_URL}/products/${id}`, body, this.withAuth())
      .pipe(map(this.mapProduct));
  }

  deleteProduct(id: string): Observable<void> {
    return this.http.delete<void>(`${API_URL}/products/${id}`, this.withAuth());
  }

  private withAuth(extra: { params?: HttpParams } = {}) {
    const token = this.auth.token;
    const headers = token
      ? new HttpHeaders({ Authorization: `Bearer ${token}` })
      : new HttpHeaders();
    return { headers, ...extra };
  }

  private toPayload(product: Partial<Product>) {
    const { name, description, price, stock } = product;
    return { name, description, price, stock };
  }

  private mapProduct = (raw: any): Product => ({
    id: raw?.id ?? raw?._id,
    name: raw?.name,
    description: raw?.description,
    price: raw?.price,
    stock: raw?.stock,
    createdAt: raw?.createdAt,
    updatedAt: raw?.updatedAt,
  });
}
