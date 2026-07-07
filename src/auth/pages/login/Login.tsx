
import { Link, useNavigate } from 'react-router-dom';
import './login.css';
import { useState, type FormEvent } from 'react';
import { loginAction } from '../../actions/login.action';
import { useAuth } from '../../../components/context/AuthContext';

export const Login = () => {

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.target as HTMLFormElement);
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;
    try {
      const response = await loginAction(username, password);
      if (response.authStatus === 'LOGIN_SUCCESS') {
        setSuccessMessage("Inicio de sesión éxitosa");

        login({
          username: username,
          nombre: username
        });

        setTimeout(() => { navigate('/home') }, 1000);
        return;
      } else {

        setError(response.message || "No se pudo entrar");
      }
    } catch (err: any) {
      setSuccessMessage("");
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.response?.data?.authStatus === "LOGIN_FAILED") {
        setError("Error al ingresar. Por favor, intente más tarde");
      }
      console.error("Error: ", err);
    }
  }

  return (
    <div>
      <div className="card">
        <form action="" onSubmit={handleSubmit}>
          <h2 className="text">Inicio de sesión</h2>
          {error && !successMessage && (
            <div className="alert alert-danger" role="alert">{error}</div>
          )}
          {successMessage && !error && (
            <div className="alert alert-success">{successMessage}</div>
          )}
          <div className="mb-3">
            <label htmlFor="exampleInputUsername" className="form-label">username </label>
            <input type="text" className="form-control" id="username" name="username" aria-description='userHelp' />
            <div id='usernameHelp' className='form-text'>Nunca compartiremos tu usuario</div>
          </div>
          <div className="mb3">
            <label htmlFor="exampleInputPassword" className='form-label'>Constraseña</label>
            <input type='password' className='form-control' id='password' name='password' aria-description='passwordHelp' />
          </div>
          <div className='mb-3 form-check'>
            <input type="checkbox" className='form-check-input' id='checkPassword' />
            <label htmlFor="exampleCheck" className='form-check-label'>Recordar constraseña</label>
          </div>
          <button type="submit" className='btn btn-primary'>Entrar</button>
          <p className='text-center mt-3'>
            No tengo cuenta
            <Link to='/registro' className='btn btn-link'>Registrarse</Link>
          </p>
        </form>
      </div>
    </div>
  )
}
