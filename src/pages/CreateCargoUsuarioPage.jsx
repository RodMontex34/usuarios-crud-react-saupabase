import { useNavigate } from 'react-router-dom';
import supabase from '../supabase/supabaseClient';
import CargoUsuarioForm from '../components/CargoUsuarioForm';

const CreateCargoUsuarioPage = () => {
  const navigate = useNavigate();

  const createCargoUsuario = async (cargoUsuarioData) => {
    const { id, ...cargoUsuarioDataWithoutId } = cargoUsuarioData;
    const { data, error } = await supabase
      .from('cargos_usuarios')
      .insert([cargoUsuarioDataWithoutId]);
    if (error) {
      console.error(error);
      return null;
    }
    return data;
  };

  const handleSubmit = (cargoUsuarioData) => {
    createCargoUsuario(cargoUsuarioData);
    navigate('/cargos-usuarios');
  };

  return (
    <div>
      <h1 style={{ color: '#111', textAlign: 'center', width: '100%' }}>Agregar Cargo Usuario</h1>
      <CargoUsuarioForm onSubmit={handleSubmit} isEditing={false} />
    </div>
  );
};

export default CreateCargoUsuarioPage;
