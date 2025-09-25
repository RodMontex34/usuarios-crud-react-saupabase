import CargoUsuarioItem from './CargoUsuarioItem';

const CargoUsuarioList = ({ cargosUsuarios, usuarios, cargos, onDelete }) => {
  // Helper para mostrar nombre de usuario y cargo
  const getUsuarioNombre = (id) => {
    const u = usuarios.find((u) => u.id === id);
    return u ? u.nombre : id;
  };
  const getCargoNombre = (id) => {
    const c = cargos.find((c) => c.id === id);
    return c ? c.cargo : id;
  };
  return (
    <div className="user-list">
      {cargosUsuarios.length === 0 ? (
        <p>No hay relaciones cargo-usuario disponibles.</p>
      ) : (
        cargosUsuarios.map((cu) => (
          <CargoUsuarioItem
            key={cu.id}
            cargoUsuario={cu}
            usuarioNombre={getUsuarioNombre(cu.id_usuario)}
            cargoNombre={getCargoNombre(cu.id_cargo)}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
};

export default CargoUsuarioList;
