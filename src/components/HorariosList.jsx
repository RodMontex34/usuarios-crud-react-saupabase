import HorariosItem from './HorariosItem';

const HorariosList = ({ horarios, onDelete }) => {
  return (
    <div className="user-list">
      {horarios.length === 0 ? (
        <p>No hay horarios disponibles.</p>
      ) : (
        horarios.map((horario) => (
          <HorariosItem key={horario.id} horario={horario} onDelete={onDelete} />
        ))
      )}
    </div>
  );
};

export default HorariosList;
