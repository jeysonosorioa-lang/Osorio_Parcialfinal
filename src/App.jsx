import { useState } from 'react'
import SelectorSala from './components/SelectorSala'
import FormularioIncidencia from './components/FormularioIncidencia'
import './App.css'

function App() {
  const [salaSeleccionada, setSalaSeleccionada] = useState(null)

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-content">
          <span className="header-tag">Soporte Técnico · Salas de Sistemas</span>
          <h1>Sistema de Reportes de Incidentes</h1>
          <p>
            Plataforma para que estudiantes y docentes reporten fallas en computadores,
            proyectores o periféricos y las asocien a la sala correspondiente.
          </p>
        </div>
      </header>

      <main className="main-grid">
        <SelectorSala
          salaSeleccionada={salaSeleccionada}
          onSeleccionarSala={setSalaSeleccionada}
        />

        <FormularioIncidencia salaSeleccionada={salaSeleccionada} />
      </main>
    </div>
  )
}

export default App
