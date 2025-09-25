import React, { useState } from "react";
import supabase from "../supabase/supabaseClient";


function ReportesPage() {
  // ...existing code for state and handlers...

  // Estados para filtros
  const [cargo, setCargo] = useState("");
  const [cargos, setCargos] = useState([]);
  const [usuariosPorCargo, setUsuariosPorCargo] = useState([]);
  const [sueldoMin, setSueldoMin] = useState("");
  const [usuariosSueldoMin, setUsuariosSueldoMin] = useState([]);
  const [sueldoRangoMin, setSueldoRangoMin] = useState("");
  const [sueldoRangoMax, setSueldoRangoMax] = useState("");
  const [usuariosSueldoRango, setUsuariosSueldoRango] = useState([]);
  const [usuariosTarde, setUsuariosTarde] = useState([]);
  const [horaInicioTarde, setHoraInicioTarde] = useState("08:00:00");
  const [horaFinTarde, setHoraFinTarde] = useState("09:00:00");
  const [usuariosTemprano, setUsuariosTemprano] = useState([]);
  const [horaInicioSalida, setHoraInicioSalida] = useState("16:00:00");
  const [horaFinSalida, setHoraFinSalida] = useState("18:00:00");

  React.useEffect(() => {
    async function fetchCargos() {
      const { data } = await supabase.from("cargos").select();
      setCargos(data || []);
    }
    fetchCargos();
  }, []);

  async function handleBuscarPorCargo(e) {
    e.preventDefault();
    if (!cargo) return;
    const { data, error } = await supabase
      .from("cargos_usuarios")
      .select("id_usuario, usuarios(nombre), cargos(cargo)")
      .eq("id_cargo", cargo);
    console.log('Respuesta cargos_usuarios:', data, error);
    setUsuariosPorCargo(data || []);
  }
  async function handleBuscarSueldoMin(e) {
    e.preventDefault();
    if (!sueldoMin) return;
    const sueldoNum = Number(sueldoMin);
    const { data, error } = await supabase
      .from("cargos_usuarios")
      .select("id_usuario, usuarios(nombre), cargos(sueldo)")
      .gt("cargos.sueldo", sueldoNum);
    console.log('Respuesta usuarios por cargo sueldo >', sueldoNum, data, error);
    setUsuariosSueldoMin(data || []);
  }
  async function handleBuscarSueldoRango(e) {
    e.preventDefault();
    if (!sueldoRangoMin || !sueldoRangoMax) return;
    const min = Number(sueldoRangoMin);
    const max = Number(sueldoRangoMax);
    const { data, error } = await supabase
      .from("cargos_usuarios")
      .select("id_usuario, usuarios(nombre), cargos(sueldo)")
      .gte("cargos.sueldo", min)
      .lte("cargos.sueldo", max);
    console.log('Respuesta usuarios por cargo sueldo entre', min, max, data, error);
    setUsuariosSueldoRango(data || []);
  }
  async function handleBuscarTarde(e) {
    if (e) e.preventDefault();
    const { data, error } = await supabase
      .from("tickeos")
      .select("id_usuario, usuarios(nombre), hora, tipo")
      .gt("hora", horaInicioTarde)
      .lte("hora", horaFinTarde)
      .eq("tipo", "entrada");
    console.log('Tickeos tarde solo entrada en intervalo:', data, error);
    setUsuariosTarde(data || []);
  }
  async function handleBuscarTemprano(e) {
    if (e) e.preventDefault();
    const { data, error } = await supabase
      .from("tickeos")
      .select("id_usuario, usuarios(nombre), hora, tipo")
      .gt("hora", horaInicioSalida)
      .lte("hora", horaFinSalida)
      .eq("tipo", "salida");
    console.log('Tickeos salida temprano en intervalo:', data, error);
    setUsuariosTemprano(data || []);
  }

  return (
    <div className="page-container" style={{ maxWidth: 900, margin: "40px auto", padding: 32 }}>
  <h2 className="page-header" style={{ textAlign: "center", marginBottom: 32, color: '#222' }}>Reportes</h2>

      {/* Reporte 1 */}
      <section style={{ marginBottom: 32 }}>
        <h4 style={{ color: '#007bff', marginBottom: 12 }}>Usuarios con el cargo seleccionado</h4>
        <form onSubmit={handleBuscarPorCargo} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 10 }}>
          <select value={cargo} onChange={e => setCargo(e.target.value)} required className="form-group" style={{ padding: 10, borderRadius: 6, border: '1px solid #e1e5e9', minWidth: 180 }}>
            <option value="">Seleccione un cargo</option>
            {cargos.map(c => (
              <option key={c.id} value={c.id}>{c.cargo}</option>
            ))}
          </select>
          <button type="submit" className="primary-btn">Buscar</button>
        </form>
        {usuariosPorCargo.length > 0 && (
          <ul className="user-list">
            {usuariosPorCargo.map(u => (
              <li className="user-item" key={u.id_usuario}>{u.usuarios?.nombre} <span style={{ color: '#007bff', fontWeight: 500 }}>({u.cargos?.cargo})</span></li>
            ))}
          </ul>
        )}
      </section>

      {/* Reporte 2 */}
      <section style={{ marginBottom: 32 }}>
        <h4 style={{ color: '#007bff', marginBottom: 12 }}>Usuarios que ganan más de X Bs</h4>
        <form onSubmit={handleBuscarSueldoMin} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 10 }}>
          <input type="number" value={sueldoMin} onChange={e => setSueldoMin(e.target.value)} placeholder="Monto Bs" required className="form-group" style={{ padding: 10, borderRadius: 6, border: '1px solid #e1e5e9', minWidth: 120 }} />
          <button type="submit" className="primary-btn">Buscar</button>
        </form>
        {usuariosSueldoMin.length > 0 && (
          <ul className="user-list">
            {usuariosSueldoMin.map(u => (
              <li className="user-item" key={u.id_usuario}>
                {u.usuarios?.nombre} <span style={{ color: '#28a745', fontWeight: 500 }}>- {u.cargos?.sueldo !== undefined && u.cargos?.sueldo !== null ? Number(u.cargos.sueldo).toLocaleString('es-BO', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + ' Bs' : '-'}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Reporte 3 */}
      <section style={{ marginBottom: 32 }}>
        <h4 style={{ color: '#007bff', marginBottom: 12 }}>Usuarios que ganan entre X y Y Bs</h4>
        <form onSubmit={handleBuscarSueldoRango} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 10 }}>
          <input type="number" value={sueldoRangoMin} onChange={e => setSueldoRangoMin(e.target.value)} placeholder="Desde Bs" required className="form-group" style={{ padding: 10, borderRadius: 6, border: '1px solid #e1e5e9', minWidth: 100 }} />
          <input type="number" value={sueldoRangoMax} onChange={e => setSueldoRangoMax(e.target.value)} placeholder="Hasta Bs" required className="form-group" style={{ padding: 10, borderRadius: 6, border: '1px solid #e1e5e9', minWidth: 100 }} />
          <button type="submit" className="primary-btn">Buscar</button>
        </form>
        {usuariosSueldoRango.length > 0 && (
          <ul className="user-list">
            {usuariosSueldoRango.map(u => (
              <li className="user-item" key={u.id_usuario}>
                {u.usuarios?.nombre} <span style={{ color: '#ffc107', fontWeight: 500 }}>- {u.cargos?.sueldo !== undefined && u.cargos?.sueldo !== null ? Number(u.cargos.sueldo).toLocaleString('es-BO', { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + ' Bs' : '-'}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Reporte 4 */}
      <section style={{ marginBottom: 32 }}>
        <h4 style={{ color: '#007bff', marginBottom: 12 }}>Usuarios que llegaron tarde</h4>
        <form onSubmit={handleBuscarTarde} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 10 }}>
          <label htmlFor="horaInicioTarde">Desde:</label>
          <select id="horaInicioTarde" value={horaInicioTarde} onChange={e => setHoraInicioTarde(e.target.value)} style={{ padding: 8, borderRadius: 6, border: '1px solid #e1e5e9' }}>
            <option value="07:00:00">07:00</option>
            <option value="07:30:00">07:30</option>
            <option value="08:00:00">08:00</option>
            <option value="08:30:00">08:30</option>
            <option value="09:00:00">09:00</option>
            <option value="09:30:00">09:30</option>
            <option value="10:00:00">10:00</option>
          </select>
          <label htmlFor="horaFinTarde">Hasta:</label>
          <select id="horaFinTarde" value={horaFinTarde} onChange={e => setHoraFinTarde(e.target.value)} style={{ padding: 8, borderRadius: 6, border: '1px solid #e1e5e9' }}>
            <option value="07:00:00">07:00</option>
            <option value="07:30:00">07:30</option>
            <option value="08:00:00">08:00</option>
            <option value="08:30:00">08:30</option>
            <option value="09:00:00">09:00</option>
            <option value="09:30:00">09:30</option>
            <option value="10:00:00">10:00</option>
          </select>
          <button type="submit" className="primary-btn">Buscar</button>
        </form>
        {usuariosTarde.length > 0 && (
          <ul className="user-list" style={{ marginTop: 10 }}>
            {usuariosTarde.map(u => (
              <li className="user-item" key={u.id_usuario}>
                {u.usuarios?.nombre} <span style={{ color: '#dc3545', fontWeight: 500 }}>- {u.hora}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* Reporte 5 */}
      <section style={{ marginBottom: 32 }}>
        <h4 style={{ color: '#007bff', marginBottom: 12 }}>Usuarios que se fueron temprano (hora_salida &lt; 18:00)</h4>
        <form onSubmit={handleBuscarTemprano} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 10 }}>
          <label htmlFor="horaInicioSalida">Desde:</label>
          <select id="horaInicioSalida" value={horaInicioSalida} onChange={e => setHoraInicioSalida(e.target.value)} style={{ padding: 8, borderRadius: 6, border: '1px solid #e1e5e9' }}>
            <option value="16:00:00">16:00</option>
            <option value="16:30:00">16:30</option>
            <option value="17:00:00">17:00</option>
            <option value="17:30:00">17:30</option>
            <option value="18:00:00">18:00</option>
            <option value="18:30:00">18:30</option>
            <option value="19:00:00">19:00</option>
          </select>
          <label htmlFor="horaFinSalida">Hasta:</label>
          <select id="horaFinSalida" value={horaFinSalida} onChange={e => setHoraFinSalida(e.target.value)} style={{ padding: 8, borderRadius: 6, border: '1px solid #e1e5e9' }}>
            <option value="16:00:00">16:00</option>
            <option value="16:30:00">16:30</option>
            <option value="17:00:00">17:00</option>
            <option value="17:30:00">17:30</option>
            <option value="18:00:00">18:00</option>
            <option value="18:30:00">18:30</option>
            <option value="19:00:00">19:00</option>
          </select>
          <button type="submit" className="primary-btn">Buscar</button>
        </form>
        {usuariosTemprano.length > 0 && (
          <ul className="user-list" style={{ marginTop: 10 }}>
            {usuariosTemprano.map(u => (
              <li className="user-item" key={u.id_usuario}>
                {u.usuarios?.nombre} <span style={{ color: '#fd7e14', fontWeight: 500 }}>- {u.hora}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default ReportesPage;
