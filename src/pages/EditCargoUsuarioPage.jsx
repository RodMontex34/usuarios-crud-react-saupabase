import { useEffect, useState } from 'react';
import supabase from '../supabase/supabaseClient';
import CargoUsuarioForm from '../components/CargoUsuarioForm';
import { useParams, useNavigate } from 'react-router-dom';

const EditCargoUsuarioPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editingCargoUsuario, setEditingCargoUsuario] = useState({});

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
    setEditingCargoUsuario(data);
  };

  const updateCargoUsuario = async (cargoUsuarioData) => {
    const { id, ...cargoUsuarioDataWithoutId } = cargoUsuarioData;
    const { data, error } = await supabase
      .from('cargos_usuarios')
      .update(cargoUsuarioDataWithoutId)
      .eq('id', id);
    if (error) {
      console.error(error);
      return null;
    }
    return data;
  };

  const handleSubmit = (cargoUsuarioData) => {
    updateCargoUsuario(cargoUsuarioData);
    navigate('/cargos-usuarios');
  };

  return (
    <div>
      <h1 style={{ color: '#111', textAlign: 'center', width: '100%' }}>Editar Cargo Usuario</h1>
      <CargoUsuarioForm onSubmit={handleSubmit} editingCargoUsuario={editingCargoUsuario} isEditing={true} />
    </div>
  );
};

export default EditCargoUsuarioPage;
