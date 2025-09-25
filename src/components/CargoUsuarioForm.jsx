import { useState, useEffect } from 'react';
import supabase from '../supabase/supabaseClient';

const CargoUsuarioForm = ({ onSubmit, editingCargoUsuario = {}, isEditing = false }) => {
  const [usuarios, setUsuarios] = useState([]);
  const [cargos, setCargos] = useState([]);
  const [formData, setFormData] = useState({
    id_usuario: editingCargoUsuario.id_usuario || '',
    id_cargo: editingCargoUsuario.id_cargo || '',
    fecha_inicio: editingCargoUsuario.fecha_inicio || ''
  });

  useEffect(() => {
    async function fetchData() {
  const { data: usuariosData } = await supabase.from('usuarios').select('id, nombre');
  const { data: cargosData } = await supabase.from('cargos').select('id, cargo');
      setUsuarios(usuariosData || []);
      setCargos(cargosData || []);
    }
    fetchData();
    if (isEditing && editingCargoUsuario && (
      editingCargoUsuario.id_usuario !== formData.id_usuario ||
      editingCargoUsuario.id_cargo !== formData.id_cargo ||
      editingCargoUsuario.fecha_inicio !== formData.fecha_inicio
    )) {
      setFormData({
        id_usuario: editingCargoUsuario.id_usuario || '',
        id_cargo: editingCargoUsuario.id_cargo || '',
        fecha_inicio: editingCargoUsuario.fecha_inicio || ''
      });
    }
  // eslint-disable-next-line
  }, [isEditing, editingCargoUsuario]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const dataToSubmit = { ...formData };
    if (isEditing) {
      dataToSubmit.id = editingCargoUsuario.id;
    }
    onSubmit(dataToSubmit);
  };

  return (
    <div className="form-container" style={{ textAlign: 'center' }}>
      <h2>{isEditing ? 'Editar Cargo Usuario' : 'Agregar Cargo Usuario'}</h2>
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
          <label htmlFor="id_cargo">Cargo:</label>
          <select id="id_cargo" name="id_cargo" value={formData.id_cargo} onChange={handleChange} required>
            <option value="">Seleccione un cargo</option>
            {cargos.map((c) => (
              <option key={c.id} value={c.id}>{c.cargo}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="fecha_inicio">Fecha de Inicio:</label>
          <input type="date" id="fecha_inicio" name="fecha_inicio" value={formData.fecha_inicio} onChange={handleChange} required />
        </div>
        <div className="form-actions">
          <button type="submit">{isEditing ? 'Actualizar' : 'Agregar'}</button>
        </div>
      </form>
    </div>
  );
};

export default CargoUsuarioForm;
