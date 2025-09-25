import { useEffect, useState } from 'react';
import supabase from '../supabase/supabaseClient';
import CargoUsuarioList from '../components/CargoUsuarioList';
import { Link } from 'react-router-dom';

const CargoUsuarioListPage = () => {
  const [cargosUsuarios, setCargosUsuarios] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [cargos, setCargos] = useState([]);

  useEffect(() => {
    getAll();
    // eslint-disable-next-line
  }, []);

  async function getAll() {
  const { data: cargosUsuariosData } = await supabase.from('cargos_usuarios').select();
    const { data: usuariosData } = await supabase.from('usuarios').select('id, nombre');
    const { data: cargosData } = await supabase.from('cargos').select('id, cargo');
    setCargosUsuarios(cargosUsuariosData || []);
    setUsuarios(usuariosData || []);
    setCargos(cargosData || []);
  }

  return (
    <div className="page-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#111' }}>
      <h1 style={{ color: '#111', textAlign: 'center', width: '100%' }}>Lista de Cargos Usuarios</h1>
      <Link to="/cargos-usuarios/create" className="btn btn-primary" style={{ marginBottom: 24 }}>Agregar Cargo Usuario</Link>
      <CargoUsuarioList cargosUsuarios={cargosUsuarios} usuarios={usuarios} cargos={cargos} />
    </div>
  );
};

export default CargoUsuarioListPage;
