import { useParams, useNavigate } from 'react-router-dom';
import supabase from '../supabase/supabaseClient';
import { useEffect, useState } from 'react';

const TickeoDeletePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tickeo, setTickeo] = useState(null);

  useEffect(() => {
    getTickeo();
    // eslint-disable-next-line
  }, [id]);

  const getTickeo = async () => {
    const { data, error } = await supabase
      .from('tickeos')
      .select('*')
      .eq('id', id)
      .single();
    if (error) {
      console.error(error);
      return;
    }
    setTickeo(data);
  };

  const deleteTickeo = async () => {
    const { data, error } = await supabase
      .from('tickeos')
      .delete()
      .eq('id', id);
    if (error) {
      console.error(error);
      return null;
    }
    return data;
  };

  const handleDelete = () => {
    deleteTickeo();
    navigate('/tickeos');
  };

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h2 style={{ color: '#111', textAlign: 'center' }}>Eliminar Tickeo</h2>
      {tickeo ? (
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#111' }}>¿Estás seguro que deseas eliminar el tickeo de <strong>{tickeo.fecha}</strong> a las <strong>{tickeo.hora}</strong>?</p>
          <button className="delete-btn" onClick={handleDelete}>Sí, Eliminar</button>
        </div>
      ) : (
        <p style={{ color: '#111' }}>Cargando datos...</p>
      )}
    </div>
  );
};

export default TickeoDeletePage;
