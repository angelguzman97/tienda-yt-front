import { useEffect, useState } from "react"
import type { Product } from "../interfaces/responses/product.response"
import { getProductByIdAction } from "../products/actions/get-product-by-id.action";

export const useProduct = (id: string) => {
    const [product, setProduct] = useState<Product>();
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");
    useEffect(() => {
        setIsLoading(true);
        getProductByIdAction(id)
            .then(res => setProduct(res))
            .catch(() => setError("No se pudo cargar el producto"))
            .finally(() => setIsLoading(false));
    }, [id]);

    return {
        product, isLoading, error
    }
}