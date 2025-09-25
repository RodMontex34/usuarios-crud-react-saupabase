import { useNavigate } from 'react-router-dom';
import supabase from '../supabase/supabaseClient';
import TickeoForm from '../components/TickeoForm';

const CreateTickeoPage = () => {
  const navigate = useNavigate();

  const createTickeo = async (tickeoData) => {
    const { id, ...tickeoDataWithoutId } = tickeoData;
    const { data, error } = await supabase
      .from('tickeos')
      .insert([tickeoDataWithoutId]);
    if (error) {
      console.error(error);
      return null;
    }
    return data;
  };

  const handleSubmit = (tickeoData) => {
    createTickeo(tickeoData);
    navigate('/tickeos');
  };

  return (
    <div>
      <h1 style={{ color: '#111', textAlign: 'center', width: '100%' }}>Agregar Tickeo</h1>
      <TickeoForm onSubmit={handleSubmit} isEditing={false} />
    </div>
  );
};

export default CreateTickeoPage;
