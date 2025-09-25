import { useEffect, useState } from 'react';
import supabase from '../supabase/supabaseClient';
import TickeoList from '../components/TickeoList';
import { Link } from 'react-router-dom';

const TickeoListPage = () => {
  const [tickeos, setTickeos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);

  useEffect(() => {
    getAll();
    // eslint-disable-next-line
  }, []);

  async function getAll() {
    const { data: tickeosData } = await supabase.from('tickeos').select();
    const { data: usuariosData } = await supabase.from('usuarios').select('id, nombre');
    setTickeos(tickeosData || []);
    setUsuarios(usuariosData || []);
  }

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#111' }}>
      <h1 style={{ color: '#111', textAlign: 'center', width: '100%' }}>Lista de Tickeos</h1>
      <Link to="/tickeos/create" className="btn btn-primary" style={{ marginBottom: 24 }}>Agregar Tickeo</Link>
      <TickeoList tickeos={tickeos} usuarios={usuarios} />
    </div>
  );
};

export default TickeoListPage;
