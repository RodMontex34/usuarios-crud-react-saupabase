import { useEffect, useState } from 'react';
import supabase from '../supabase/supabaseClient';
import HorariosForm from '../components/HorariosForm';
import { useParams, useNavigate } from 'react-router-dom';

const EditHorarioPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editingHorario, setEditingHorario] = useState({});

  useEffect(() => {
    getHorario();
    // eslint-disable-next-line
  }, [id]);

  const getHorario = async () => {
    const { data, error } = await supabase
      .from('horarios')
      .select('*')
      .eq('id', id)
      .single();
    if (error) {
      console.error(error);
      return;
    }
    setEditingHorario(data);
  };

  const updateHorario = async (horarioData) => {
    const { id, ...horarioDataWithoutId } = horarioData;
    const { data, error } = await supabase
      .from('horarios')
      .update(horarioDataWithoutId)
      .eq('id', id);
    if (error) {
      console.error(error);
      return null;
    }
    return data;
  };

  const handleSubmit = (horarioData) => {
    updateHorario(horarioData);
    navigate('/horarios');
  };

  return (
    <div>
      <h1 style={{ color: '#111', textAlign: 'center', width: '100%' }}>Editar Horario</h1>
      <HorariosForm onSubmit={handleSubmit} editingHorario={editingHorario} isEditing={true} />
    </div>
  );
};

export default EditHorarioPage;
