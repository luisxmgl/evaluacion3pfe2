import React, { useState } from 'react';
import Encabezado from './components/Encabezado';
import TarjetaPasaje from './components/TarjetaPasaje';

function App() {
  const [numeroPasajes, setNumeroPasajes] = useState(1);
  const [mostrarModal, setMostrarModal] = useState(true);

  return (
    <div style={styles.app}>



      {mostrarModal && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <span style={styles.modalIcon}>🚌</span>
            <h2 style={styles.modalTitulo}>¡Bienvenido a Buses del Sur!</h2>
            <p style={styles.modalTexto}>
              Encuentra los mejores pasajes al sur de Chile.<br />
              Seguridad, comodidad y los  mejores precios te esperan.
            </p>
            <button style={styles.boton} onClick={() => setMostrarModal(false)}>
              Ver pasajes disponibles
            </button>
          </div>
        </div>
      )}

      <Encabezado />

      <main style={styles.main}>
        <div style={styles.inputCard}>
          <label style={styles.label} htmlFor="pasajes">
            N° de pasajes
          </label>
          <input
            id="pasajes"
            type="number"
            min="0"
            value={numeroPasajes}
            onChange={(e) => setNumeroPasajes(e.target.value)}
            style={styles.input}
          />
        </div>
        <TarjetaPasaje numeroPasajes={numeroPasajes} />
      </main>
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    background: '#f0f4f8',
    fontFamily: "'Inter', sans-serif",
  },
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modal: {
    background: '#ffffff',
    borderRadius: '16px',
    padding: '40px 36px',
    maxWidth: '400px',
    width: '90%',
    textAlign: 'center',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
  },
  modalIcon: {
    fontSize: '52px',
  },
  modalTitulo: {
    fontFamily: "'Playfair Display', serif",
    fontSize: '1.5rem',
    color: '#1a1a2e',
    margin: '12px 0 8px',
  },
  modalTexto: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.95rem',
    color: '#555',
    lineHeight: 1.6,
    marginBottom: '24px',
  },
  boton: {
    background: '#c2771c',
    color: '#e2b96f',
    border: 'none',
    borderRadius: '8px',
    padding: '12px 24px',
    fontSize: '0.95rem',
    fontWeight: 600,
    fontFamily: "'Inter', sans-serif",
    cursor: 'pointer',
  },
  main: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '40px 20px',
    gap: '28px',
  },
  inputCard: {
    background: '#ffffff',
    borderRadius: '12px',
    padding: '20px 28px',
    boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    width: '100%',
    maxWidth: '420px',
  },
  label: {
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.95rem',
    fontWeight: 600,
    color: '#1a1a2e',
    whiteSpace: 'nowrap',
  },
  input: {
    flex: 1,
    padding: '10px 14px',
    fontSize: '1.1rem',
    fontWeight: 600,
    fontFamily: "'Inter', sans-serif",
    color: '#0f3460',
    border: '2px solid #d0dce8',
    borderRadius: '8px',
    outline: 'none',
    textAlign: 'center',
    transition: 'border-color 0.2s',
  },
};

export default App;