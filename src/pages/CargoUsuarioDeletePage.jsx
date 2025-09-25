import { useParams, useNavigate } from 'react-router-dom';
import supabase from '../supabase/supabaseClient';
import { useEffect, useState } from 'react';

const CargoUsuarioDeletePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cargoUsuario, setCargoUsuario] = useState(null);

  useEffect(() => {
    getCargoUsuario();
    // eslint-disable-next-line
  }, [id]);

  const getCargoUsuario = async () => {
    const { data, error } = await supabase
      .from('cargos_usuarios')
      .select('*')
      .eq('id', id)
      .single();
    if (error) {
      console.error(error);
      return;
    }
    setCargoUsuario(data);
  };

  const deleteCargoUsuario = async () => {
    const { data, error } = await supabase
      .from('cargos_usuarios')
      .delete()
      .eq('id', id);
    if (error) {
      console.error(error);
      return null;
    }
    return data;
  };

  const handleDelete = () => {
    deleteCargoUsuario();
    navigate('/cargos-usuarios');
  };

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h2 style={{ color: '#111', textAlign: 'center' }}>Eliminar Cargo Usuario</h2>
      {cargoUsuario ? (
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#111' }}>¿Estás seguro que deseas eliminar la relación de cargo-usuario con ID <strong>{cargoUsuario.id}</strong>?</p>
          <button className="delete-btn" onClick={handleDelete}>Sí, Eliminar</button>
        </div>
      ) : (
        <p style={{ color: '#111' }}>Cargando datos...</p>
      )}
    </div>
  );
};

export default CargoUsuarioDeletePage;
