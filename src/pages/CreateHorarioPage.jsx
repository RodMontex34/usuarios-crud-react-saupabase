import { useNavigate } from 'react-router-dom';
import supabase from '../supabase/supabaseClient';
import HorariosForm from '../components/HorariosForm';

const CreateHorarioPage = () => {
  const navigate = useNavigate();

  const createHorario = async (horarioData) => {
    const { id, ...horarioDataWithoutId } = horarioData;
    const { data, error } = await supabase
      .from('horarios')
      .insert([horarioDataWithoutId]);
    if (error) {
      console.error(error);
      return null;
    }
    return data;
  };

  const handleSubmit = (horarioData) => {
    createHorario(horarioData);
    navigate('/horarios');
  };

  return (
    <div>
      <h1 style={{ color: '#111', textAlign: 'center', width: '100%' }}>Agregar Nuevo Horario</h1>
      <HorariosForm onSubmit={handleSubmit} isEditing={false} />
    </div>
  );
};

export default CreateHorarioPage;
