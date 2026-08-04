import React, { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Badge, Button, Form, Nav, Navbar, NavDropdown, Offcanvas, OffcanvasBody } from 'react-bootstrap';
import { Container } from 'react-bootstrap';
import logo from '../../logo.jpg';
import { FaSearch, FaShoppingCart } from 'react-icons/fa';
import './miNavBar.css';
import { useCart } from '../context/CartContext';
import { CartList } from '../cartList/CartList';
import { formatCurrency } from '../../utils/formatCurrency';
import type { Product } from '../../interfaces/responses/product.response';
import { useProducts } from '../../hooks/useProducts';

export const NavBar = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('query') || "";
  const [search, setSearch] = useState(query);

  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [showSuggestions, setShowSuggestions] = useState<boolean>(false);
  const { productCount, totalPrice, totalItems, showCartMenu, openCartMenu, closeCartMenu, clearCart } = useCart();

  const { productos } = useProducts()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;

    setSearch(value);

    const filter = productos?.filter((product) =>
      product.nombre
        .toLowerCase()
        .includes(value.toLowerCase())
    );


    setFilteredProducts(filter || []);
    setShowSuggestions(true);
  };

  const handleSearch = (event: React.KeyboardEvent<HTMLInputElement>) => {
    console.log("Search: ", search);

    if (event.key !== "Enter") return;
    const newSearchParams = new URLSearchParams();
    if (search.trim() !== "") {
      newSearchParams.set("query", search);
      setSearchParams(newSearchParams);
    }
    if (filteredProducts.length > 0) {
      navigate(`/productos/${filteredProducts[0].id}`)
    }
    setShowSuggestions(false);
  };

  const handleLogout = () => {
    logout();
    clearCart();
  };

  const handleCheckout = () => {
    if (user) {
      navigate("/checkout");
    } else {
      navigate("/login")
    }
  }

  return (
    <Navbar expand="lg" className="color-navbar fixed-top" >
      <Container>
        <Nav className='d-flex align-items-center'>
          <img src={logo} alt="logo tienda" className='imagen-logo' />

          <Navbar.Brand className='ms-3' as={Link} to="/">Tienda</Navbar.Brand>
          <div className='search-container'>
            <Form className='d-flex'>
              <Form.Control type='search'
                placeholder='Buscar producto'
                className='me-2 w-auto' aria-label='Search'
                onChange={handleChange}
                value={search}
                onKeyDown={handleSearch}
                onFocus={() => {
                  if (search.trim() !== "") {
                    setShowSuggestions(true);
                  }
                }} />
              <Button className='bg bg-dark' type='submit'>
                <FaSearch />
              </Button>

              {showSuggestions && (
                <div className='search-suggestions'>
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((prod) => (
                      <Link to={`productos/${prod.id}`}
                        className='suggestion-item'
                        onClick={() => {
                          setShowSuggestions(false);
                          setSearch("")
                        }}>
                        <img src={`${prod.imageUrl}`} alt={prod.nombre}
                          className='suggestion-image' />
                        <div className='suggestion-details'>
                          <div className='suggestion-name'>
                            {prod.nombre}
                          </div>
                          <div className='suggestion-price'>
                            {formatCurrency(prod.precio)}
                          </div>

                        </div>
                      </Link>
                    ))
                  )
                    : (
                      <div className='no-result'>
                        No se encontraron resultados
                      </div>
                    )}
                </div>
              )}
            </Form>
          </div>
        </Nav>


        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link href="#" className='cart-icon' onClick={openCartMenu}>
              <FaShoppingCart size={25} />
              {productCount > 0 && (
                <Badge pill bg='danger' className='m-1'>
                  {productCount}
                </Badge>
              )
              }
            </Nav.Link>
            {user ? (
              <NavDropdown title={`${user?.username}`} id="basic-nav-dropdown">
                <NavDropdown.Item as={Link} to={'/perfil'}>Perfil</NavDropdown.Item>
                <NavDropdown.Item href="#action/3.2">Ayuda</NavDropdown.Item>
                <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout}>
                  Cerrar sesión
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <Nav.Link as={Link} to='/login'>
                Iniciar sesión
              </Nav.Link>
            )
            }
          </Nav>
        </Navbar.Collapse>
      </Container>

      <Offcanvas show={showCartMenu} onHide={closeCartMenu} placement='end'>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Carrito de compras</Offcanvas.Title>
        </Offcanvas.Header>
        <OffcanvasBody>
          <CartList />
          <div className='cart-total'>
            <hr />
            <p className='total-text'>
              <strong>Total: </strong>
              {formatCurrency(totalPrice * totalItems)}
            </p>
            {
              totalItems > 0 && (
                <Button className='bg-green text-white w-100 mt-3'
                  onClick={handleCheckout}>
                  {user ? "Pagar" : "Iniciar sesión para continuar"}</Button>
              )
            }
          </div>
        </OffcanvasBody>
      </Offcanvas>
    </Navbar>
  )
}

