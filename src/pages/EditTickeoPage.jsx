import { useEffect, useState } from 'react';
import supabase from '../supabase/supabaseClient';
import TickeoForm from '../components/TickeoForm';
import { useParams, useNavigate } from 'react-router-dom';

const EditTickeoPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editingTickeo, setEditingTickeo] = useState({});

  useEffect(() => {
    getTickeo();
    // eslint-disable-next-line
  }, [id]);

  const getTickeo = async () => {
    const { data, error } = await supabase
      .from('tickeos')
      .select('*')
      .eq('id', id)
      .single();
    if (error) {
      console.error(error);
      return;
    }
    setEditingTickeo(data);
  };

  const updateTickeo = async (tickeoData) => {
    const { id, ...tickeoDataWithoutId } = tickeoData;
    const { data, error } = await supabase
      .from('tickeos')
      .update(tickeoDataWithoutId)
      .eq('id', id);
    if (error) {
      console.error(error);
      return null;
    }
    return data;
  };

  const handleSubmit = (tickeoData) => {
    updateTickeo(tickeoData);
    navigate('/tickeos');
  };

  return (
    <div>
      <h1 style={{ color: '#111', textAlign: 'center', width: '100%' }}>Editar Tickeo</h1>
      <TickeoForm onSubmit={handleSubmit} editingTickeo={editingTickeo} isEditing={true} />
    </div>
  );
};

export default EditTickeoPage;
