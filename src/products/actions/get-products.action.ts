import { tiendaApi } from "../../api/api"
import type { Product } from "../../interfaces/responses/product.response"

export const getProductsActions = async (): Promise<Product[]> => {
    const { data } = await tiendaApi.get<Product[]>('/productos');

    return data.map(product => ({
        ...product,
        imageUrl: `http://localhost:8080${product.imageUrl}`,
    }));
}