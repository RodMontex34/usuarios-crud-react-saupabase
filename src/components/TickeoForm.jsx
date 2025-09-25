import { useState, useEffect } from 'react';
import supabase from '../supabase/supabaseClient';

const TickeoForm = ({ onSubmit, editingTickeo = {}, isEditing = false }) => {
  const [usuarios, setUsuarios] = useState([]);
  const [formData, setFormData] = useState({
    id_usuario: editingTickeo.id_usuario || '',
    fecha: editingTickeo.fecha || '',
    hora: editingTickeo.hora || '',
    tipo: editingTickeo.tipo || ''
  });

  useEffect(() => {
    async function fetchUsuarios() {
      const { data: usuariosData } = await supabase.from('usuarios').select('id, nombre');
      setUsuarios(usuariosData || []);
    }
    fetchUsuarios();
    if (isEditing && editingTickeo && (
      editingTickeo.id_usuario !== formData.id_usuario ||
      editingTickeo.fecha !== formData.fecha ||
      editingTickeo.hora !== formData.hora ||
      editingTickeo.tipo !== formData.tipo
    )) {
      setFormData({
        id_usuario: editingTickeo.id_usuario || '',
        fecha: editingTickeo.fecha || '',
        hora: editingTickeo.hora || '',
        tipo: editingTickeo.tipo || ''
      });
    }
    // eslint-disable-next-line
  }, [isEditing, editingTickeo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const dataToSubmit = { ...formData };
    if (isEditing) {
      dataToSubmit.id = editingTickeo.id;
    }
    onSubmit(dataToSubmit);
  };

  return (
    <div className="form-container" style={{ textAlign: 'center' }}>
      <h2>{isEditing ? 'Editar Tickeo' : 'Agregar Tickeo'}</h2>
      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-group">
          <label htmlFor="id_usuario">Usuario:</label>
          <select id="id_usuario" name="id_usuario" value={formData.id_usuario} onChange={handleChange} required>
            <option value="">Seleccione un usuario</option>
            {usuarios.map((u) => (
              <option key={u.id} value={u.id}>{u.nombre}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="fecha">Fecha:</label>
          <input type="date" id="fecha" name="fecha" value={formData.fecha} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="hora">Hora:</label>
          <input type="time" id="hora" name="hora" value={formData.hora} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="tipo">Tipo:</label>
          <select id="tipo" name="tipo" value={formData.tipo} onChange={handleChange} required>
            <option value="">Seleccione tipo</option>
            <option value="entrada">Entrada</option>
            <option value="salida">Salida</option>
          </select>
        </div>
        <div className="form-actions">
          <button type="submit">{isEditing ? 'Actualizar' : 'Agregar'}</button>
        </div>
      </form>
    </div>
  );
};

export default TickeoForm;
