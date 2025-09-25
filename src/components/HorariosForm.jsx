import { useState, useEffect } from 'react';

const HorariosForm = ({ onSubmit, editingHorario = {}, isEditing = false }) => {
  const [formData, setFormData] = useState({
    hora_ingreso: editingHorario.hora_ingreso || '',
    hora_salida: editingHorario.hora_salida || ''
  });

  useEffect(() => {
    if (isEditing && editingHorario && (editingHorario.hora_ingreso !== formData.hora_ingreso || editingHorario.hora_salida !== formData.hora_salida)) {
      setFormData({
        hora_ingreso: editingHorario.hora_ingreso || '',
        hora_salida: editingHorario.hora_salida || ''
      });
    }
    // eslint-disable-next-line
  }, [isEditing, editingHorario]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const dataToSubmit = { ...formData };
    if (isEditing) {
      dataToSubmit.id = editingHorario.id;
    }
    onSubmit(dataToSubmit);
  };

  return (
    <div className="form-container" style={{ textAlign: 'center' }}>
      <h2>{isEditing ? 'Editar Horario' : 'Agregar Nuevo Horario'}</h2>
      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-group">
          <label htmlFor="hora_ingreso">Hora de Ingreso:</label>
          <input type="time" id="hora_ingreso" name="hora_ingreso" value={formData.hora_ingreso} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="hora_salida">Hora de Salida:</label>
          <input type="time" id="hora_salida" name="hora_salida" value={formData.hora_salida} onChange={handleChange} />
        </div>
        <div className="form-actions">
          <button type="submit">{isEditing ? 'Actualizar' : 'Agregar'}</button>
        </div>
      </form>
    </div>
  );
};

export default HorariosForm;
