import { createContext, useContext, useEffect, useState, type PropsWithChildren } from "react";
import type { CartItem, Product } from "../../interfaces/responses/product.response";


interface CartContextProps {
    //state
    products: CartItem[];
    productCount: number;
    errorMessage: string;
    showCartMenu: boolean;
    totalItems: number;
    totalPrice: number;

    //methods
    openCartMenu: () => void;
    closeCartMenu: () => void;
    isInCart: (product: Product) => boolean;
    addCart: (product: Product, quantity: number) => void;
    incrementQuantity: (productId: string) => void;
    decrementQuantity: (productId: string) => void;
    removeFromCart: (productId: string) => void;
    clearCart: () => void;

}

export const CartContext = createContext({} as CartContextProps);

const getProductsFromLocalStorage = (): CartItem[] => {
    const cartsStorage = localStorage.getItem('cart-product');
    if (!cartsStorage) return [];

    try {
        return JSON.parse(cartsStorage);
    } catch (error) {
        console.log(error);

        return [];
    }
};

export const CartProvider = ({ children }: PropsWithChildren) => {
    const [cart, setCart] = useState<CartItem[]>(getProductsFromLocalStorage);
    const [errorMessage, setErrorMessage] = useState<string>("");
    const [showCartMenu, setShowCartMenu] = useState<boolean>(false);

    const openCartMenu = () => {
        setShowCartMenu(true);
    };

    const closeCartMenu = () => {
        setShowCartMenu(false);
    }

    // Total de productos
    const totalItems = cart.reduce(
        (acc, item) => acc + item.quantity, 0
    );

    // Total de precio
    const totalPrice = cart.reduce(
        (acc, item) => acc + item.product.precio * item.quantity, 0
    )

    const addCart = (product: Product, quantity: number) => {
        const exists = cart.find((p) => p.product.id === product.id);

        if (exists) {
            const totalQuantity = exists.quantity + quantity;
            if (totalQuantity > product.stock) {
                setErrorMessage(`No hay suficiente stock disponible. Solo puedes agregar ${product.stock - exists.quantity} unidades más`);
                return;
            } else {
                // Para cuando el nuevo cambio depende del anterior
                setCart((currentCart) =>
                    currentCart.map((item) =>
                        item.product.id === product.id ?
                            { ...item, quantity: item.quantity + quantity }
                            : item
                    )
                );
                setErrorMessage("");
            }

        } else {
            if (quantity > product.stock) {
                setErrorMessage(`No hay suficiente stock disponible. Solo puedes agregar ${product.stock} más`);
                return;
            } else {

                setCart((currentCart) => [...currentCart, { product, quantity }]);
                setErrorMessage("");
            }
        };
        setShowCartMenu(true);
    };

    const incrementQuantity = (productId: string) => {
        setCart((currentCart) =>
            currentCart.map((item) => {
                if (item.product.id !== productId) {
                    return item;
                }
                if (item.quantity >= item.product.stock) {
                    return item;
                }
                return {
                    ...item,
                    quantity: item.quantity + 1
                };
            }))
    };

    const decrementQuantity = (productId: string) => {
        // setCart((currentCart) =>
        //     currentCart.map((item) => {
        //         if (item.product.id !== productId && item.quantity > 1) {
        //             return item;
        //         }
        //         if (item.quantity >= item.product.stock) {
        //             return item;
        //         }
        //         return {
        //             ...item,
        //             quantity: item.quantity - 1
        //         };
        //     }));

        // Elimina cuando llega a 0
        setCart((curretnCart) =>
            curretnCart.map((item) =>
                item.product.id === productId
                    ? {
                        ...item,
                        quantity: item.quantity - 1
                    }
                    : item
            ).filter((item) => item.quantity > 0)
        );
    };

    // Remueve directamente al seleccionarlo
    const removeFromCart = (productId: string) => {
        setCart((currentCart) => currentCart.filter((item) => item.product.id !== productId));
    };

    const clearCart = () => {
        setCart([]);
        localStorage.removeItem("cart-product");
    }

    const isInCart = (product: Product) => {
        return cart.some((p) => p.product.id === product.id);
    };

    useEffect(() => {
        localStorage.setItem('cart-product', JSON.stringify(cart));
    }, [cart]);


    const value: CartContextProps = {
        //state
        products: cart,
        productCount: cart.length,
        errorMessage,
        showCartMenu,
        totalItems,
        totalPrice,

        //methods
        openCartMenu,
        closeCartMenu,
        isInCart,
        addCart,
        incrementQuantity,
        decrementQuantity,
        removeFromCart,
        clearCart

    }

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    )

}

export const useCart = () => useContext(CartContext);