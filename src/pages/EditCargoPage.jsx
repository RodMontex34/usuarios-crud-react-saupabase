import { useEffect, useState } from 'react';
import supabase from '../supabase/supabaseClient';
import CargosForm from '../components/CargosForm';
import { useParams, useNavigate } from 'react-router-dom';

const EditCargoPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editingCargo, setEditingCargo] = useState({});

  useEffect(() => {
    getCargo();
    // eslint-disable-next-line
  }, [id]);

  const getCargo = async () => {
    const { data, error } = await supabase
      .from('cargos')
      .select('*')
      .eq('id', id)
      .single();
    if (error) {
      console.error(error);
      return;
    }
    setEditingCargo(data);
  };

  const updateCargo = async (cargoData) => {
    const { id, ...cargoDataWithoutId } = cargoData;
    const { data, error } = await supabase
      .from('cargos')
      .update(cargoDataWithoutId)
      .eq('id', id);
    if (error) {
      console.error(error);
      return null;
    }
    return data;
  };

  const handleSubmit = (cargoData) => {
    updateCargo(cargoData);
    navigate('/cargos');
  };

  return (
    <div>
      <h1 style={{ color: '#111', textAlign: 'center', width: '100%' }}>Editar Cargo</h1>
      <CargosForm onSubmit={handleSubmit} editingCargo={editingCargo} isEditing={true} />
    </div>
  );
};

export default EditCargoPage;
