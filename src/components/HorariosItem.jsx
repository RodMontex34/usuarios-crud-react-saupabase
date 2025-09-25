import { Link } from 'react-router-dom';

const HorariosItem = ({ horario, onDelete }) => {
  return (
    <div className="user-item">
      <div className="user-info">
        <h4>Ingreso: {horario.hora_ingreso}</h4>
        <h4>Salida: {horario.hora_salida}</h4>
      </div>
      <div className="user-actions">
        <Link to={`/horarios/edit/${horario.id}`} className="edit-btn">Editar</Link>
        <Link to={`/horarios/delete/${horario.id}`} className="delete-btn">Eliminar</Link>
        {onDelete && (
          <button className="delete-btn" onClick={() => onDelete(horario.id)} style={{ display: 'none' }}>Eliminar</button>
        )}
      </div>
    </div>
  );
};

export default HorariosItem;
