import React from 'react';

function Encabezado() {
  return (
    <header style={styles.header}>
      <div style={styles.logoArea}>
        <img src="/busicon.png" alt="Logo" style={styles.icono} />
        <div>
          <h1 style={styles.nombre}>Buses del Sur</h1>
                <p style={styles.slogan}>¡Sí, somos del sur!</p>
        </div>
      </div>
    </header>
  );
}

const styles = {
  header: {
    background: 'linear-gradient(135deg, #3b1f0e 0%, #6b3a1f 50%, #a0522d 100%)',
    padding: '28px 40px',
    display: 'flex',
    alignItems: 'center',
    boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
  },
  logoArea: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  icono: {
    width: '52px',
    height: '52px',
    objectFit: 'contain',
  },
  nombre: {
    margin: 0,
    fontFamily: "'Playfair Display', serif",
    fontSize: '2rem',
    fontWeight: 700,
    color: '#f4a336',
    letterSpacing: '0.5px',
  },
  slogan: {
    margin: '4px 0 0',
    fontFamily: "'Inter', sans-serif",
    fontSize: '0.95rem',
    color: '#f5cfa0',
    fontWeight: 400,
  },
};

export default Encabezado;