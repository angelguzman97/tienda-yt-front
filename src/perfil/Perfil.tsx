
import {
    MDBCol,
    MDBContainer,
    MDBRow,
    MDBCard,
    MDBCardText,
    MDBCardBody,
    MDBCardImage
} from 'mdb-react-ui-kit';
import { usePerfil } from '../hooks/usePerfil';
import { Button, Form, Modal } from 'react-bootstrap';
import "./Perfil.css"
import { useState } from 'react';
import { CustomLoader } from '../components/custom/CustomLoader';
import { actualizarImagenPerfilAction, actualizarUsuarioAction } from './actions/perfilUsuario.action';
import { useAlert } from '../components/alerts/AlertContext';
import { FaCamera } from 'react-icons/fa';

export const Perfil = () => {

    const { perfil, refetch, isLoading, error } = usePerfil();
    const { showSuccess, showError } = useAlert();
    const [showModal, setShowModal] = useState<boolean>(false)
    const [nombre, setNombre] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [telefono, setTelefono] = useState<string>("");
    const [pais, setPais] = useState<string>("");

    if (isLoading) {
        return <CustomLoader />
    }
    if (error) {
        return <div>{error}</div>
    }

    if (!perfil) {
        return null;
    }

    // Cierra modal
    const handleClose = () => {
        setShowModal((prev) => !prev)
    }

    // Actualiza perfil
    const handleUpdate = async () => {
        try {

            await actualizarUsuarioAction({
                nombre: nombre,
                email: email,
                telefono: telefono,
                pais: pais
            });

            await refetch(); // Refresca la informacion de perfil

            setShowModal(false);
            showSuccess("Actualizado correctamente");
        } catch (error: any) {
            showError(error)
        }
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files) {
            return;
        }
        const file = e.target.files[0];

        try {
            await actualizarImagenPerfilAction(file);

            await refetch();

            showSuccess("Foto actualizado correctamente");

        } catch (error: any) {
            showError(error.response.data.message ?? "No se pudo actualizar imagen");
        }

    }


    return (
        <section>
            <MDBContainer className="py-5">
                <MDBRow>
                    <MDBCol lg="4">
                        <MDBCard className="mb-4">
                            <MDBCardBody className="text-center">
                                <div className='position-relative d-inline-block profile-image-container'>

                                    <MDBCardImage
                                        src={perfil?.imagenUrl ? perfil.imagenUrl : "https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-chat/ava3.webp"}
                                        alt="avatar"
                                        className="profile-avatar-image"
                                        fluid />
                                    {/* Icono de camapra para subir una nueva imagen */}
                                    <div className="profile-camera-icon">
                                        <label htmlFor='file-upload' className='profile-camera-label'>
                                            <FaCamera color='white' />
                                        </label>
                                    </div>
                                    {/* Input para una nueva imagen */}
                                    <Form.Control
                                        id='file-upload'
                                        type="file"
                                        onChange={handleImageUpload}
                                        className="profile-file-input"
                                        accept='image/*'
                                    />
                                </div>
                                <p className="text-muted mb-1 mt-3">@{perfil?.username}</p>
                                <p className="text-muted mb-1 mt-3">Usuario</p>
                            </MDBCardBody>
                        </MDBCard>
                    </MDBCol>

                    <MDBCol lg="8">
                        <MDBCard className="mb-4">
                            <MDBCardBody>
                                <MDBRow>
                                    <MDBCol sm="3">
                                        <MDBCardText>Nombre</MDBCardText>
                                    </MDBCol>
                                    <MDBCol sm="9">
                                        <MDBCardText className="text-muted">{perfil?.nombre || "No especificado"}</MDBCardText>
                                    </MDBCol>
                                </MDBRow>
                                <hr />

                                <MDBRow>
                                    <MDBCol sm="3">
                                        <MDBCardText>Email</MDBCardText>
                                    </MDBCol>
                                    <MDBCol sm="9">
                                        <MDBCardText className="text-muted">{perfil?.email}</MDBCardText>
                                    </MDBCol>
                                </MDBRow>
                                <hr />

                                <MDBRow>
                                    <MDBCol sm="4">
                                        <MDBCardText>Teléfono</MDBCardText>
                                    </MDBCol>
                                    <MDBCol sm="9">
                                        <MDBCardText className="text-muted">{perfil?.telefono || "No especificado"}</MDBCardText>
                                    </MDBCol>
                                </MDBRow>
                                <hr />

                                <MDBRow>
                                    <MDBCol sm="3">
                                        <MDBCardText>País</MDBCardText>
                                    </MDBCol>
                                    <MDBCol sm="9">
                                        <MDBCardText className="text-muted">{perfil?.pais || "No especificado"}</MDBCardText>
                                    </MDBCol>
                                </MDBRow>
                                <hr />
                                <Button variant='primary' onClick={() => {
                                    setShowModal(true);
                                    setNombre(perfil.nombre);
                                    setEmail(perfil.email);
                                    setTelefono(perfil.telefono);
                                    setPais(perfil.pais);
                                }}>Editar</Button>
                            </MDBCardBody>
                        </MDBCard>
                    </MDBCol>
                </MDBRow>
            </MDBContainer>

            <Modal show={showModal} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Editar Perfil</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form.Group className='mb-3'>
                        <Form.Label>Nombre</Form.Label>
                        <Form.Control
                            type='text'
                            name='nombre'
                            value={nombre}
                            onChange={(e: any) => setNombre(e.target.value)}
                            required
                        />
                    </Form.Group>

                    <Form.Group className='mb-3'>
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type='email'
                            name='email'
                            value={email}
                            onChange={(e: any) => setEmail(e.target.value)}
                            required
                        />
                    </Form.Group>

                    <Form.Group className='mb-3'>
                        <Form.Label>Teléfono</Form.Label>
                        <Form.Control
                            type='text'
                            name='telefono'
                            value={telefono}
                            onChange={(e: any) => setTelefono(e.target.value)}
                            required
                        />
                    </Form.Group>

                    <Form.Group className='mb-3'>
                        <Form.Label>País</Form.Label>
                        <Form.Control
                            type='text'
                            name='pais'
                            value={pais}
                            onChange={(e: any) => setPais(e.target.value)}
                            required
                        />
                    </Form.Group>

                    <Button variant='primary' onClick={handleUpdate}>
                        Guardar
                    </Button>

                </Modal.Body>

            </Modal>
        </section>
    );
}