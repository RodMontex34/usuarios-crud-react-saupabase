import { useParams, useNavigate } from 'react-router-dom';
import supabase from '../supabase/supabaseClient';
import { useEffect, useState } from 'react';

const CargosDeletePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cargo, setCargo] = useState(null);

  useEffect(() => {
    getCargo();
    // eslint-disable-next-line
  }, [id]);

  const getCargo = async () => {
    const { data, error } = await supabase
      .from('cargos')
      .select('*')
      .eq('id', id)
      .single();
    if (error) {
      console.error(error);
      return;
    }
    setCargo(data);
  };

  const deleteCargo = async () => {
    const { data, error } = await supabase
      .from('cargos')
      .delete()
      .eq('id', id);
    if (error) {
      console.error(error);
      return null;
    }
    return data;
  };

  const handleDelete = () => {
    deleteCargo();
    navigate('/cargos');
  };

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h2 style={{ color: '#111', textAlign: 'center' }}>Eliminar Cargo</h2>
      {cargo ? (
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#111' }}>¿Estás seguro que deseas eliminar el cargo: <strong>{cargo.nombre}</strong>?</p>
          <button className="delete-btn" onClick={handleDelete}>Sí, Eliminar</button>
        </div>
      ) : (
        <p style={{ color: '#111' }}>Cargando datos del cargo...</p>
      )}
    </div>
  );
};

export default CargosDeletePage;
