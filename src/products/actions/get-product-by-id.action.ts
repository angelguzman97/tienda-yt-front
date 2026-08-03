import { tiendaApi } from "../../api/api"
import type { Product } from "../../interfaces/responses/product.response"

export const getProductByIdAction = async (id: string): Promise<Product> => {
    if (!id) throw new Error('Id is required');
    if (id === '') {
        return {
            id: '',
            nombre: '',
            descripcion: '',
            precio: 0,
            stock: 0,
            imageUrl: ''
        } as unknown as Product;
    };
    const { data } = await tiendaApi.get<Product>(`/productos/${id}`);
    
    return {...data, imageUrl: `http://localhost:8080${data.imageUrl}`};
}