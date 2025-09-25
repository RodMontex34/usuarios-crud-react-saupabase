import { Link } from 'react-router-dom';

const TickeoItem = ({ tickeo, usuarioNombre, onDelete }) => {
  return (
    <div className="user-item">
      <div className="user-info">
        <h4>Usuario: {usuarioNombre}</h4>
        <h4>Fecha: {tickeo.fecha}</h4>
        <h4>Hora: {tickeo.hora}</h4>
        <h4>Tipo: {tickeo.tipo}</h4>
      </div>
      <div className="user-actions">
        <Link to={`/tickeos/edit/${tickeo.id}`} className="edit-btn">Editar</Link>
        <Link to={`/tickeos/delete/${tickeo.id}`} className="delete-btn">Eliminar</Link>
        {onDelete && (
          <button className="delete-btn" onClick={() => onDelete(tickeo.id)} style={{ display: 'none' }}>Eliminar</button>
        )}
      </div>
    </div>
  );
};

export default TickeoItem;
