import CargosItem from './CargosItem';

const CargosList = ({ cargos, onDelete }) => {
  return (
    <div className="user-list">
      {cargos.length === 0 ? (
        <p>No hay cargos disponibles.</p>
      ) : (
        cargos.map((cargo) => (
          <CargosItem key={cargo.id} cargo={cargo} onDelete={onDelete} />
        ))
      )}
    </div>
  );
};

export default CargosList;
