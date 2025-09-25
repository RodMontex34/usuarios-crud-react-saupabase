import {useParams, useNavigate} from 'react-router-dom';
import supabase from '../supabase/supabaseClient';
import { useEffect, useState } from "react";

const UserDeletePage = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const [usuario,setUsuario] = useState(null);

    useEffect(()=>{
        getUser();
    },);

    const getUser = async() => {
        const {data,error} = await supabase
                                    .from("usuarios")
                                    .select("*")
                                    .eq("id",id)
                                    .single();
        if(error){
            console.error(error);
            return;
        }
        console.log(data);
        setUsuario(data);
    }

    const deleteUser = async() => {
        const {data,error} = await supabase
                                    .from("usuarios")
                                    .delete()
                                    .eq("id",id);
        if(error){
            console.error(error);
            return null;
        }
        return data;
    }

    const handleDelete = () => {
        console.log('Deleting user with id:', id);
        deleteUser();
        navigate('/users');
    };

    return (
        <div className="page-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h2 style={{ color: '#111', textAlign: 'center' }}>Eliminar Usuario</h2>
            {usuario ? (
                <div style={{ textAlign: 'center' }}>
                    <p style={{ color: '#111' }}>¿Estás seguro que deseas eliminar al usuario: <strong>{usuario.nombre}</strong>?</p>
                    <button className="delete-btn" onClick={handleDelete}>Sí, Eliminar</button>
                </div>
            ) : (
                <p style={{ color: '#111' }}>Cargando datos del usuario...</p>
            )}
        </div>
    );
};

export default UserDeletePage;  