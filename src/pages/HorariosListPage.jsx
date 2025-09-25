import { useEffect, useState } from 'react';
import supabase from '../supabase/supabaseClient';
import HorariosList from '../components/HorariosList';
import { Link } from 'react-router-dom';

const HorariosListPage = () => {
  const [horarios, setHorarios] = useState([]);

  useEffect(() => {
    getHorarios();
// eslint-disable-next-line
  }, []);

  async function getHorarios() {
    const { data, error } = await supabase.from('horarios').select();
    if (error) {
      console.error(error);
      return;
    }
    setHorarios(data);
  }

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#111' }}>
      <h1 style={{ color: '#111', textAlign: 'center', width: '100%' }}>Lista de Horarios</h1>
      <Link to="/horarios/create" className="btn btn-primary" style={{ marginBottom: 24 }}>Agregar Nuevo Horario</Link>
      <HorariosList horarios={horarios} />
    </div>
  );
};

export default HorariosListPage;
