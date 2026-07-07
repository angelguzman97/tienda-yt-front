
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { Login } from './auth/pages/login/Login';
import { Register } from './auth/pages/login/Register';
import './App.css';
import { Home } from './auth/pages/home/Home';
import { VerificationPage } from './components/VerificationPage';
import { Layout } from './components/views/Layout';
import { ProductDetails } from './products/pages/ProductDetails';
import { Perfil } from './perfil/Perfil';

export const App = () => {
    return (
        <Router>
            <div className='App'>
                <div className='container-principal'>
                    <Routes>
                        {/* Rutas dentro del layout */}
                        <Route path='/' element={<Layout />}>
                            {/* Home */}
                            <Route path='/home' element={<Home />} />
                            <Route path='/' element={<Home />} />
                            <Route path='/productos/:id' element={<ProductDetails />} />
                            <Route path='/perfil' element={<Perfil />} />
                        </Route>

                        {/* Ruta para el login */}
                        <Route path='/login' element={<Login />} />
                        {/* Ruta para el registro */}
                        <Route path='/registro' element={<Register />} />
                        {/* Verificació */}
                        <Route path='/verification' element={<VerificationPage />} />
                    </Routes>
                </div>
            </div>
        </Router>
    )
}
