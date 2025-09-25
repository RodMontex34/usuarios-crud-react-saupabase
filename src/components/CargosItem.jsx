const CargosItem = ({ cargo, onDelete }) => {
  return (
    <div className="user-item">
      <div className="user-info">
        <h4>{cargo.cargo}</h4>
  <p>Sueldo: {Number(cargo.sueldo).toLocaleString('en-US')} Bs</p>
      </div>
      <div className="user-actions">
        <Link to={`/cargos/edit/${cargo.id}`} className="edit-btn">Editar</Link>
        <Link to={`/cargos/delete/${cargo.id}`} className="delete-btn">Eliminar</Link>
        {onDelete && (
          <button className="delete-btn" onClick={() => onDelete(cargo.id)} style={{ display: 'none' }}>Eliminar</button>
        )}
      </div>
    </div>
  );
};

import { Link } from 'react-router-dom';
export default CargosItem;
