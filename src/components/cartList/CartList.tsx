import { useContext } from "react"
import { CartContext } from "../context/CartContext"
import { CartProduct } from "./CartProduct";

export const CartList = () => {
    const { products } = useContext(CartContext);

    if (products.length === 0) {
        return <p>Carrito vacío</p>
    };

    return (
        <div className="cart-items-container">
            {products.map(item => (
                <CartProduct
                    key={item.product.id}
                    item={item}
                />
            ))}
        </div>
    )
}
