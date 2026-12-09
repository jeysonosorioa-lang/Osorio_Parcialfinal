import { useEffect, useState } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'

function SelectorSala({ salaSeleccionada, onSeleccionarSala }) {
  const [salas, setSalas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const obtenerSalasFirestore = async () => {
    const consulta = await getDocs(collection(db, 'salas_computo'))
    return consulta.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))
  }

  useEffect(() => {
    let activo = true

    obtenerSalasFirestore()
      .then((listaSalas) => {
        if (activo) {
          setSalas(listaSalas)
        }
      })
      .catch((err) => {
        console.error('Error al consultar salas_computo:', err)
        if (activo) {
          setError(
            'No se pudieron cargar las salas desde Firestore. Verifica tus credenciales en src/firebase/config.js y las reglas de seguridad de la colección salas_computo.'
          )
        }
      })
      .finally(() => {
        if (activo) {
          setCargando(false)
        }
      })

    return () => {
      activo = false
    }
  }, [])

  const recargarSalas = async () => {
    setCargando(true)
    setError('')

    try {
      const listaSalas = await obtenerSalasFirestore()
      setSalas(listaSalas)
    } catch (err) {
      console.error('Error al consultar salas_computo:', err)
      setError(
        'No se pudieron cargar las salas desde Firestore. Verifica tus credenciales en src/firebase/config.js y las reglas de seguridad de la colección salas_computo.'
      )
    } finally {
      setCargando(false)
    }
  }

  return (
    <section className="panel" aria-labelledby="titulo-selector-sala">
      <div className="panel-header">
        <div>
          <span className="step-badge">Paso 1</span>
          <h2 id="titulo-selector-sala">Seleccionar sala de cómputo</h2>
          <p className="panel-subtitle">
            Elige la sala donde se presentó la falla del computador o proyector.
          </p>
        </div>
        <button
          type="button"
          className="btn-secondary"
          onClick={recargarSalas}
          disabled={cargando}
        >
          {cargando ? 'Cargando...' : 'Actualizar'}
        </button>
      </div>

      {cargando && (
        <div className="state-box">
          <p>Consultando salas disponibles en Firestore...</p>
        </div>
      )}

      {!cargando && error && (
        <div className="alert alert-error" role="alert">
          <strong>Error de conexión:</strong> {error}
        </div>
      )}

      {!cargando && !error && salas.length === 0 && (
        <div className="state-box">
          <p>
            No hay salas registradas en la colección <code>salas_computo</code>.
          </p>
          <p className="muted">
            Agrega documentos manualmente en Firestore con los campos{' '}
            <code>nombreSala</code>, <code>bloque</code> y{' '}
            <code>equiposActivos</code>.
          </p>
        </div>
      )}

      {!cargando && !error && salas.length > 0 && (
        <div className="salas-grid" role="list">
          {salas.map((sala) => {
            const estaSeleccionada = salaSeleccionada?.id === sala.id

            return (
              <button
                key={sala.id}
                type="button"
                className={`sala-card ${estaSeleccionada ? 'sala-card-active' : ''}`}
                onClick={() => onSeleccionarSala(sala)}
                aria-pressed={estaSeleccionada}
              >
                <div className="sala-card-top">
                  <h3>{sala.nombreSala || 'Sala sin nombre'}</h3>
                  {estaSeleccionada && (
                    <span className="selected-pill">Seleccionada</span>
                  )}
                </div>

                <p className="sala-bloque">
                  <strong>Bloque:</strong> {sala.bloque || 'No especificado'}
                </p>

                <div className="sala-meta">
                  <span className="equipos-badge">
                    {sala.equiposActivos ?? 0} equipos activos
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default SelectorSala
