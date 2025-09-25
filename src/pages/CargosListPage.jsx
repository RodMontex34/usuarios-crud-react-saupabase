import { useEffect, useState } from 'react';
import supabase from '../supabase/supabaseClient';
import CargosList from '../components/CargosList';
import { Link } from 'react-router-dom';

const CargosListPage = () => {
  const [cargos, setCargos] = useState([]);

  useEffect(() => {
    getCargos();
    // eslint-disable-next-line
  }, []);

  async function getCargos() {
    const { data, error } = await supabase.from('cargos').select();
    if (error) {
      console.error(error);
      return;
    }
    setCargos(data);
  }

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#111' }}>
      <h1 style={{ color: '#111', textAlign: 'center', width: '100%' }}>Lista de Cargos</h1>
      <Link to="/cargos/create" className="btn btn-primary" style={{ marginBottom: 24 }}>Agregar Nuevo Cargo</Link>
      <CargosList cargos={cargos} />
    </div>
  );
};

export default CargosListPage;
