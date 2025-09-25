import TickeoItem from './TickeoItem';

const TickeoList = ({ tickeos, usuarios, onDelete }) => {
  const getUsuarioNombre = (id) => {
    const u = usuarios.find((u) => u.id === id);
    return u ? u.nombre : id;
  };
  return (
    <div className="user-list">
      {tickeos.length === 0 ? (
        <p>No hay tickeos disponibles.</p>
      ) : (
        tickeos.map((t) => (
          <TickeoItem key={t.id} tickeo={t} usuarioNombre={getUsuarioNombre(t.id_usuario)} onDelete={onDelete} />
        ))
      )}
    </div>
  );
};

export default TickeoList;
