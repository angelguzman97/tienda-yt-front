import { useEffect, useState } from "react";
import { getProductsActions } from "../products/actions/get-products.action";
import type { Product } from "../responses/product.response";

export const useProducts = () => {
    const [productos, setProductos] = useState<Product[]>();
    useEffect(() => {
        getProductsActions()
            .then(resp => setProductos(resp));

    }, []);

    return {
        productos
    };

};