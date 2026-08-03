import { Button, Card, Col, Row } from "react-bootstrap";
import type { CartItem, } from "../../interfaces/responses/product.response"
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../../utils/formatCurrency";
import { useState } from "react";

interface Props {
    item: CartItem;
}
export const CartProduct = ({ item }: Props) => {

    const { incrementQuantity, decrementQuantity, removeFromCart, totalPrice } = useCart();

    const [errorMessage, setErrorMessage] = useState<string>("");
    const handleIncrementQuantity = (productId: string, stock: number) => {
        if (item.quantity < stock) {
            incrementQuantity(productId);
            setErrorMessage("");
            return;
        }
        setErrorMessage("No hay suficiente stock disponible");
    };

    const handleDecrementQuantity = (productId: string) => {
        decrementQuantity(productId);
        setErrorMessage("");
    };

    return (
        <>
            {errorMessage && (
                <div className="alert alert-danger" role='alert'>
                    {errorMessage}
                </div>
            )}
            <Card className="product-detail-card">
                <Row className="g-0">
                    <Col md={6}>
                        <Card.Img
                            variant="top"
                            src={item.product.imageUrl}
                            className="product-detail-img"
                        />
                    </Col>
                    <Col md={6}>
                        <Card.Body>
                            <Card.Title>{item.product.nombre}</Card.Title>

                            <Card.Text>
                                <strong>Precio unitario: </strong>
                                {formatCurrency(item.product.precio || 0)}
                            </Card.Text>

                            <div className="quantity-container">
                                <Button variant="secondary" disabled={item.quantity === 1} onClick={() => handleDecrementQuantity(item.product.id)}>
                                    -
                                </Button>
                                <span className="quantity">{item.quantity}</span>
                                <Button variant="secondary" onClick={() => handleIncrementQuantity(item.product.id, item.product.stock)}>
                                    +
                                </Button>
                            </div>
                            <Card.Text>
                                <strong>Precio total: </strong>
                                {formatCurrency(totalPrice)}
                            </Card.Text>

                            <Button variant="danger" onClick={() => removeFromCart(item.product.id)}>
                                Eliminar
                            </Button>
                        </Card.Body>
                    </Col>
                </Row>
            </Card>
        </>
    )
}
