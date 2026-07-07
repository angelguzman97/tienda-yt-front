export interface Product {
    id: string;
    nombre: string;
    descripcion: string;
    precio: number;
    stock: number;
    imageUrl: string;
}

export interface ProductResponse {
    productos: Product[];
}

export interface CartItem {
    product: Product;
    quantity: number;
}