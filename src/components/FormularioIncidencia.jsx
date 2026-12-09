import { useState } from 'react'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config'

const ESTADO_INICIAL = {
  numeroEquipo: '',
  reportadoPor: '',
  prioridad: 'Media',
  descripcionFalla: '',
}

function FormularioIncidencia({ salaSeleccionada }) {
  const [formulario, setFormulario] = useState(ESTADO_INICIAL)
  const [enviando, setEnviando] = useState(false)
  const [mensajeExito, setMensajeExito] = useState('')
  const [mensajeError, setMensajeError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormulario((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMensajeExito('')
    setMensajeError('')

    if (!salaSeleccionada) {
      setMensajeError('Debes seleccionar una sala de cómputo antes de enviar el reporte.')
      return
    }

    if (
      !formulario.numeroEquipo.trim() ||
      !formulario.reportadoPor.trim() ||
      !formulario.descripcionFalla.trim()
    ) {
      setMensajeError('Por favor completa todos los campos obligatorios.')
      return
    }

    setEnviando(true)

    try {
      const nuevoReporte = {
        sala: salaSeleccionada.nombreSala,
        numeroEquipo: formulario.numeroEquipo.trim(),
        descripcionFalla: formulario.descripcionFalla.trim(),
        reportadoPor: formulario.reportadoPor.trim(),
        prioridad: formulario.prioridad,
        fechaReporte: serverTimestamp(),
      }

      const docRef = await addDoc(collection(db, 'reportes_fallas'), nuevoReporte)

      setMensajeExito(
        `Ticket registrado correctamente en "${salaSeleccionada.nombreSala}" (ID: ${docRef.id}).`
      )
      setFormulario(ESTADO_INICIAL)
    } catch (err) {
      console.error('Error al guardar en reportes_fallas:', err)
      setMensajeError(
        'No se pudo guardar el reporte en Firestore. Verifica tu configuración y reglas de escritura en la colección reportes_fallas.'
      )
    } finally {
      setEnviando(false)
    }
  }

  return (
    <section className="panel" aria-labelledby="titulo-formulario-incidencia">
      <div className="panel-header">
        <div>
          <span className="step-badge">Paso 2</span>
          <h2 id="titulo-formulario-incidencia">Reportar falla técnica</h2>
          <p className="panel-subtitle">
            Completa los detalles del daño para generar un ticket en soporte técnico.
          </p>
        </div>
      </div>

      <div className={`selected-room-banner ${salaSeleccionada ? 'has-room' : ''}`}>
        {salaSeleccionada ? (
          <>
            <span className="banner-label">Sala seleccionada:</span>
            <strong>{salaSeleccionada.nombreSala}</strong>
            <span className="banner-sub">({salaSeleccionada.bloque})</span>
          </>
        ) : (
          <span>
            Selecciona una sala en el panel izquierdo para habilitar el registro del incidente.
          </span>
        )}
      </div>

      {mensajeExito && (
        <div className="alert alert-success" role="status">
          {mensajeExito}
        </div>
      )}

      {mensajeError && (
        <div className="alert alert-error" role="alert">
          {mensajeError}
        </div>
      )}

      <form className="incident-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="numeroEquipo">Número de equipo o dispositivo</label>
          <input
            id="numeroEquipo"
            name="numeroEquipo"
            type="text"
            placeholder="Ej. PC-12 o Proyector-01"
            value={formulario.numeroEquipo}
            onChange={handleChange}
            disabled={!salaSeleccionada || enviando}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reportadoPor">Reportado por</label>
          <input
            id="reportadoPor"
            name="reportadoPor"
            type="text"
            placeholder="Nombre del estudiante o docente"
            value={formulario.reportadoPor}
            onChange={handleChange}
            disabled={!salaSeleccionada || enviando}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="prioridad">Prioridad del incidente</label>
          <select
            id="prioridad"
            name="prioridad"
            value={formulario.prioridad}
            onChange={handleChange}
            disabled={!salaSeleccionada || enviando}
          >
            <option value="Baja">Baja — No impide el uso de la sala</option>
            <option value="Media">Media — Afecta un equipo de trabajo</option>
            <option value="Alta">Alta — Impide dictar clase (ej. proyector o red)</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="descripcionFalla">Descripción de la falla</label>
          <textarea
            id="descripcionFalla"
            name="descripcionFalla"
            rows="4"
            placeholder="Describe brevemente el daño (ej. El monitor no enciende, el proyector no detecta HDMI...)"
            value={formulario.descripcionFalla}
            onChange={handleChange}
            disabled={!salaSeleccionada || enviando}
            required
          />
        </div>

        <button
          type="submit"
          className="btn-primary"
          disabled={!salaSeleccionada || enviando}
        >
          {enviando ? 'Enviando reporte...' : 'Guardar ticket de falla'}
        </button>
      </form>
    </section>
  )
}

export default FormularioIncidencia
