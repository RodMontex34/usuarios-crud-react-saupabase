import { useState, useEffect } from 'react';

const CargosForm = ({ onSubmit, editingCargo = {}, isEditing = false }) => {
  const [formData, setFormData] = useState({
    cargo: editingCargo.cargo || '',
    sueldo: editingCargo.sueldo || ''
  });

  useEffect(() => {
    if (isEditing && editingCargo && (editingCargo.cargo !== formData.cargo || editingCargo.sueldo !== formData.sueldo)) {
      setFormData({
        cargo: editingCargo.cargo || '',
        sueldo: editingCargo.sueldo || ''
      });
    }
    // eslint-disable-next-line
  }, [isEditing, editingCargo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const dataToSubmit = { ...formData };
    if (isEditing) {
      dataToSubmit.id = editingCargo.id;
    }
    onSubmit(dataToSubmit);
  };

  return (
    <div className="form-container" style={{ textAlign: 'center' }}>
      <h2>{isEditing ? 'Editar Cargo' : 'Agregar Nuevo Cargo'}</h2>
      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-group">
          <label htmlFor="cargo">Cargo:</label>
          <input type="text" id="cargo" name="cargo" value={formData.cargo} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label htmlFor="sueldo">Sueldo:</label>
          <input type="number" id="sueldo" name="sueldo" value={formData.sueldo} onChange={handleChange} />
        </div>
        <div className="form-actions">
          <button type="submit">{isEditing ? 'Actualizar' : 'Agregar'}</button>
        </div>
      </form>
    </div>
  );
};

export default CargosForm;
