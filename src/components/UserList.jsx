import {Link} from 'react-router-dom';
import UserItem from './UserItem';

const UserList = ({ usuarios,onDelete,Loading }) => {
    if (Loading) return <div>Loading...</div>;

    return (
        <div className="user-page" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', color: '#111' }}>
            <div className="user-header" style={{ width: '100%', maxWidth: 700, textAlign: 'center', color: '#111' }}>
                <h2>Lista de Usuarios {usuarios.length}</h2>
                <Link to="/users/create" className="btn btn-primary">Crear Usuario</Link>
            </div>
            <div className="user-list" style={{ color: '#111', width: '100%', maxWidth: 700 }}>
                {usuarios.length === 0 ? (
                    <p>No hay usuarios disponibles.</p>
                ) : (
                    usuarios.map((usuario) => (
                        <UserItem key={usuario.id} usuario={usuario} onDelete={onDelete} />
                    ))
                )}                        
            </div>
        </div>
    );
}

export default UserList;