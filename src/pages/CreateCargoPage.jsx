import { useNavigate } from 'react-router-dom';
import supabase from '../supabase/supabaseClient';
import CargosForm from '../components/CargosForm';

const CreateCargoPage = () => {
  const navigate = useNavigate();

  const createCargo = async (cargoData) => {
    const { id, ...cargoDataWithoutId } = cargoData;
    const { data, error } = await supabase
      .from('cargos')
      .insert([cargoDataWithoutId]);
    if (error) {
      console.error(error);
      return null;
    }
    return data;
  };

  const handleSubmit = (cargoData) => {
    createCargo(cargoData);
    navigate('/cargos');
  };

  return (
    <div>
      <h1 style={{ color: '#111', textAlign: 'center', width: '100%' }}>Agregar Nuevo Cargo</h1>
      <CargosForm onSubmit={handleSubmit} isEditing={false} />
    </div>
  );
};

export default CreateCargoPage;
