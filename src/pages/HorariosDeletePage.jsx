import { useParams, useNavigate } from 'react-router-dom';
import supabase from '../supabase/supabaseClient';
import { useEffect, useState } from 'react';

const HorariosDeletePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [horario, setHorario] = useState(null);

  useEffect(() => {
    getHorario();
    // eslint-disable-next-line
  }, [id]);

  const getHorario = async () => {
    const { data, error } = await supabase
      .from('horarios')
      .select('*')
      .eq('id', id)
      .single();
    if (error) {
      console.error(error);
      return;
    }
    setHorario(data);
  };

  const deleteHorario = async () => {
    const { data, error } = await supabase
      .from('horarios')
      .delete()
      .eq('id', id);
    if (error) {
      console.error(error);
      return null;
    }
    return data;
  };

  const handleDelete = () => {
    deleteHorario();
    navigate('/horarios');
  };

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h2 style={{ color: '#111', textAlign: 'center' }}>Eliminar Horario</h2>
      {horario ? (
        <div style={{ textAlign: 'center' }}>
          <p style={{ color: '#111' }}>¿Estás seguro que deseas eliminar el horario de <strong>{horario.hora_ingreso}</strong> a <strong>{horario.hora_salida}</strong>?</p>
          <button className="delete-btn" onClick={handleDelete}>Sí, Eliminar</button>
        </div>
      ) : (
        <p style={{ color: '#111' }}>Cargando datos del horario...</p>
      )}
    </div>
  );
};

export default HorariosDeletePage;
