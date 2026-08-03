import './ProductCard.css';
import { Button, Card } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../components/context/CartContext';
import type { Product } from '../../interfaces/responses/product.response';
import { formatCurrency } from '../../utils/formatCurrency';
import { useAuth } from '../../components/context/AuthContext';


interface Props {
  id?: string;
  nombre: string;
  descripcion: string;
  precio: number;
  image?: string;
  stock?: number;
}
export const ProductCard = ({ id, nombre, descripcion, precio, image, stock }: Props) => {
  const navigate = useNavigate();

  const { addCart } = useCart();
  const { user } = useAuth();



  const product: Product = {
    id: id || "", nombre, descripcion, precio, imageUrl: image || "", stock: stock || 0
  }

  const handleAddCart = () => {
    if (!!user) {
      addCart(product, 1);
    } else {
      navigate('/login');
    }
  }

  return (
    <Card className='product-card card'>
      <Card.Body className='card-body'>
        <div className='rounded-3'>
          <img src={image} alt={nombre} />
        </div>

        <div className="pt-5 px-4 pb-4 ">
          <div>
            <h3 className='fw-normal text-sm'>{nombre}</h3>
            <p className="text-sm-start text-uppercase">{descripcion}</p>
          </div>

          <div className='flex-fill align-items-center justify-content-between'>
            <p className="fw-semibold text-lg-start">{formatCurrency(precio)}</p>

            <Link to={`/productos/${id}`}>
              <Button
                size='sm'
                variant='primary'
              >
                Ver producto
              </Button>
            </Link>
            <Button size='sm' variant='dark' onClick={handleAddCart}>
              Agregar al carrito
            </Button>
          </div>
        </div>
      </Card.Body>

    </Card>
  );
}
