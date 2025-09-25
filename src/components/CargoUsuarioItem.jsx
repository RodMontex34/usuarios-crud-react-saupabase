import { Link } from 'react-router-dom';

const CargoUsuarioItem = ({ cargoUsuario, onDelete, usuarioNombre, cargoNombre }) => {
  return (
    <div className="user-item">
      <div className="user-info">
  <h4>Usuario: {usuarioNombre}</h4>
  <h4>Cargo: {cargoNombre}</h4>
  <h4>Fecha de Inicio: {cargoUsuario.fecha_inicio}</h4>
      </div>
      <div className="user-actions">
        <Link to={`/cargos-usuarios/edit/${cargoUsuario.id}`} className="edit-btn">Editar</Link>
        <Link to={`/cargos-usuarios/delete/${cargoUsuario.id}`} className="delete-btn">Eliminar</Link>
        {onDelete && (
          <button className="delete-btn" onClick={() => onDelete(cargoUsuario.id)} style={{ display: 'none' }}>Eliminar</button>
        )}
      </div>
    </div>
  );
};

export default CargoUsuarioItem;
