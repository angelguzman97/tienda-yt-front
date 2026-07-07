import { Link, useSearchParams } from 'react-router-dom'

export const VerificationPage = () => {
    const [searchParams] = useSearchParams();
    const status = searchParams.get('status');
    let message = "success";
    let messageType = "info";

    switch (status) {
        case "success":
            message = "¡Tu correo ha sido verificado exitosamente! Ahora puedes iniciar sesión";
            messageType = "success";
            break;
        case "invalid-token":
            message = "El token de verificación es inválido";
            messageType = "error";
            break;
        case "expired":
            message = "El token de verificación ha expirado. Por favor, solicite uno nuevo";
            messageType = "error";
            break;
        case "error":
            message = "Ocurrió un error durante la verificación. Por favor solicite uno nuevo";
            messageType = "error";
            break;

        default:
            message = "verificando...";
            messageType = "info";
            break;
    }

    console.log({message});
    
    return (
        <div className={`verification-container ${messageType}`}>
            <h1>Verificación de email</h1>
            <p>{message}</p>
             {messageType === "success" && (
                    <Link to={'/login'} className='btn btn-primary'>Iniciar Sesión</Link>
             )}
        </div>
    )
}
