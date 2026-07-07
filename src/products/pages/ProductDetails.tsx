import { useParams } from "react-router-dom"
import { useProduct } from "../../hooks/useProduct";
import { useCart } from "../../components/context/CartContext";
import { useState } from "react";
import { Button, Card, Col, Container, Row } from "react-bootstrap";
import { formatCurrency } from "../../utils/formatCurrency";
import './ProductDetails.css';

export const ProductDetails = () => {
  const { id } = useParams();
  const { product, isLoading, error } = useProduct(id || "");
  const { addCart, errorMessage, openCartMenu } = useCart();
  const [quantity, setQuantity] = useState<number>(1);

  const totalPrice = (product?.precio || 0) * quantity;

  if (isLoading) {
    return <h1>Cargando...</h1>
  }

  if (error) {
    return <h1>{error}</h1>
  }

  const handleAddCart = () => {
    if (!product) return;
    addCart(product, quantity);
    openCartMenu();
  }

  const incrementQuantity = () => {
    if (quantity >= 1) {
      setQuantity((prev) => prev + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1)
    };
  };

  return (
    <Container className="product-detail-container">
      <Card className="product-detail-card">
        <Row className="g-0">
          <Col md={6}>
            <Card.Img
              variant="top"
              src={product?.imageUrl}
              className="product-detail-img"
            />
          </Col>
          <Col md={6}>
            <Card.Body>
              <Card.Title>{product?.nombre}</Card.Title>
              <Card.Text>
                <strong>Descripción: </strong>
                {product?.descripcion}
              </Card.Text>
              <Card.Text>
                <strong>Precio unitario: </strong>
                {formatCurrency(product?.precio || 0)}
              </Card.Text>
              <Card.Text>
                <strong>Stock: </strong>
                {product?.stock}
              </Card.Text>
              <div className="quantity-container">
                <Button variant="secondary" disabled={quantity === 1} onClick={decrementQuantity}>
                  -
                </Button>
                <span className="quantity">{quantity}</span>
                <Button variant="secondary" disabled={quantity === product?.stock} onClick={incrementQuantity}>
                  +
                </Button>
              </div>
              <Card.Text>
                <strong>Precio total: </strong>
                {formatCurrency(totalPrice)}
              </Card.Text>
              {errorMessage && (
                <div className="alert alert-danger" role='alert'>
                  {errorMessage}
                </div>
              )}

              <Button variant="primary"
                onClick={handleAddCart}>
                Agregar al carrito
              </Button>
            </Card.Body>
          </Col>
        </Row>
      </Card>

    </Container>

  )
}
