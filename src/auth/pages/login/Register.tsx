import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom"
import { registroAction } from "../../actions/register.action";
import { useAlert } from "../../../components/alerts/AlertContext";

export const Register = () => {

    const { showSuccess, showError } = useAlert();
    const navigate = useNavigate();

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const formData = new FormData(event.target as HTMLFormElement);
        const nombre = formData.get('nombre') as string;
        const username = formData.get('username') as string;
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;
        const confirmPassword = formData.get('confirmPassword') as string;
        if (password !== confirmPassword) {
            showError("Las contraseñas no coinciden");
            return;
        }
        try {
            const response = await registroAction(nombre, username, email, password);
            if (response.authStatus === 'USER_CREATED_SUCCESSFULLY') {
                showSuccess(response.message);

                setTimeout(() => { navigate('/login') }, 4000);
                return;
            } else {

                showError(response.message || "No se pudo completar el registro");
            }
        } catch (err: any) {
            if (err.response?.data?.message) {
                showError(err.response.data.message);
            } else if (err.response?.data?.authStatus === "USER_NOT_CREATED") {
                showError("No se pudo crear el usuario. Por favor, intente nuevamente");
            }
            console.error("Error: ", err);
        }


    }

    return (
        <div className="card">
            <form action="" onSubmit={handleSubmit}>
                <h2 className="text">Crear cuenta</h2>
                <div>
                    <label htmlFor="nombre" className="form-label">Nombre</label>
                    <input type="text" className="form-control" name="nombre" id="nombre" required />
                </div>
                <div>
                    <label htmlFor="username" className="form-label">Username</label>
                    <input type="text" className="form-control" name="username" id="username" required />
                </div>
                <div>
                    <label htmlFor="email" className="form-label">Email</label>
                    <input type="email" className="form-control" name="email" id="email" required />
                </div>
                <div>
                    <label htmlFor="password" className="form-label">Constraseña</label>
                    <input type="password" className="form-control" name="password" id="password" required />
                </div>
                <div>
                    <label htmlFor="confirmPassword" className="form-label">Constraseña</label>
                    <input type="password" className="form-control" name="confirmPassword" id="confirmPassword" required />
                </div>
                <button type="submit" className="btn btn-primary w-100">Registrar</button>
                <p className='text-center mt-3'>
                    Ya tengo cuenta
                    <Link to='/login' className='btn btn-link'>Entrar</Link>
                </p>
            </form>

        </div>
    )
}
