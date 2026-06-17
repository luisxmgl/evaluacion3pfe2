import React, { useState } from 'react';

const DESTINOS = [
  { nombre: 'Pucón', region: 'Región de La Araucanía', precio: 15000, imagen: '/vv.jpg' },
  { nombre: 'La Serena', region: 'Región de Coquimbo', precio: 22000, imagen: '/laserena.jpg' },
  { nombre: 'Valdivia', region: 'Región de Los Ríos', precio: 18000, imagen: '/valdivia.jpg' },
];

function TarjetaPasaje({ numeroPasajes }) {
  const [indice, setIndice] = useState(0);
  const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);
  const destino = DESTINOS[indice];
  const cantidad = parseInt(numeroPasajes) || 0;
  const total = destino.precio * cantidad;

  const formatPesos = (valor) =>
    valor.toLocaleString('es-CL', { style: 'currency', currency: 'CLP' });

  const anterior = () => setIndice((i) => (i - 1 + DESTINOS.length) % DESTINOS.length);
  const siguiente = () => setIndice((i) => (i + 1) % DESTINOS.length);

  const handlePagar = () => {
    if (cantidad === 0) { alert('Ingresa al menos 1 pasaje.'); return; }
    setMostrarConfirmacion(true);
  };

  return (
    <div>
      {mostrarConfirmacion && (
        <div style={styles.overlay}>
          <div style={styles.modal}>
            <span style={{ fontSize: '48px' }}>✅</span>
            <h2 style={styles.modalTitulo}>Muchas gracias por tu compra!</h2>
            <p style={styles.modalTexto}>Resumen de tu compra:</p>
            <div style={styles.resumen}>
              <div style={styles.filaModal}><span>Destino</span><strong>{destino.nombre}</strong></div>
              <div style={styles.filaModal}><span>Pasajes</span><strong>{cantidad}</strong></div>
              <div style={styles.filaModal}><span>Precio</span><strong>{formatPesos(destino.precio)}</strong></div>
              <div style={{ ...styles.filaModal }}><span>Total pagado</span><strong style={{ color: '#e2b96f', fontSize: '1.1rem' }}>{formatPesos(total)}</strong></div>
            </div>
            <button style={styles.botonCerrar} onClick={() => setMostrarConfirmacion(false)}>Cerrar</button>
          </div>
        </div>
      )}

      <div style={styles.tarjeta}>
        <div style={styles.imagenWrapper}>
          <img src={destino.imagen} alt={destino.nombre} style={styles.imagen} />
          <div style={styles.badgeDestino}>{destino.nombre}</div>
          <button style={{ ...styles.flecha, left: '10px' }} onClick={anterior}>‹</button>
          <button style={{ ...styles.flecha, right: '10px' }} onClick={siguiente}>›</button>
          <div style={styles.puntos}>
            {DESTINOS.map((_, i) => (
              <span key={i} onClick={() => setIndice(i)} style={{ ...styles.punto, background: i === indice ? '#e2b96f' : 'rgba(255,255,255,0.5)' }} />
            ))}
          </div>
        </div>

        <div style={styles.cuerpo}>
          <h2 style={styles.destinoTitulo}>✈ Destino: {destino.nombre}</h2>
          <p style={styles.subtitulo}>{destino.region} — Chile</p>
          <div style={styles.divider} />
          <div style={styles.fila}>
            <span style={styles.etiqueta}>Precio por pasaje</span>
            <span style={styles.valor}>{formatPesos(destino.precio)}</span>
          </div>
          <div style={styles.fila}>
            <span style={styles.etiqueta}>Cantidad de pasajes</span>
            <span style={styles.valor}>{cantidad}</span>
          </div>
          <div style={styles.divider} />
          <button style={styles.totalBox} onClick={handlePagar}>
            <span style={styles.totalLabel}>Total a pagar</span>
            <span style={styles.totalValor}>{formatPesos(total)} →</span>
          </button>
          <div style={{ textAlign: 'center' }}>
            <a href="https://github.com/luisxmgl/" target="_blank" rel="noreferrer">
              <img src="/github.png" alt="GitHub" style={{ width: '32px', height: '32px', marginTop: '14px', cursor: 'pointer' }} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal: { background: '#ffffff', borderRadius: '16px', padding: '36px', maxWidth: '380px', width: '90%', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' },
  modalTitulo: { fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: '#1a1a2e', margin: '10px 0 4px' },
  modalTexto: { color: '#888', fontSize: '0.9rem', marginBottom: '16px' },
  resumen: { background: '#f0f4f8', borderRadius: '10px', padding: '16px', marginBottom: '20px', textAlign: 'left' },
  filaModal: { display: 'flex', justifyContent: 'space-between', fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', color: '#444', marginBottom: '8px' },
  botonCerrar: { background: 'linear-gradient(135deg, #1a1a2e, #0f3460)', color: '#e2b96f', border: 'none', borderRadius: '8px', padding: '12px 28px', fontSize: '0.95rem', fontWeight: 600, fontFamily: "'Inter', sans-serif", cursor: 'pointer' },
  tarjeta: { background: '#ffffff', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 8px 32px rgba(0,0,0,0.12)', maxWidth: '420px', width: '100%' },
  imagenWrapper: { position: 'relative', height: '220px', overflow: 'hidden' },
  imagen: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' },
  badgeDestino: { position: 'absolute', bottom: '36px', left: '12px', background: 'rgba(15, 52, 96, 0.85)', color: '#e2b96f', padding: '4px 14px', borderRadius: '20px', fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: '0.85rem' },
  flecha: { position: 'absolute', top: '50%', transform: 'translateY(-50%)', background: 'rgba(0,0,0,0.4)', color: '#fff', border: 'none', borderRadius: '50%', width: '32px', height: '32px', fontSize: '1.4rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  puntos: { position: 'absolute', bottom: '10px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '6px' },
  punto: { width: '8px', height: '8px', borderRadius: '50%', cursor: 'pointer', transition: 'background 0.2s' },
  cuerpo: { padding: '24px' },
  destinoTitulo: { margin: '0 0 4px', fontFamily: "'Playfair Display', serif", fontSize: '1.4rem', color: '#1a1a2e' },
  subtitulo: { margin: '0 0 16px', fontFamily: "'Inter', sans-serif", fontSize: '0.85rem', color: '#888' },
  divider: { height: '1px', background: '#eee', margin: '16px 0' },
  fila: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' },
  etiqueta: { fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', color: '#555' },
  valor: { fontFamily: "'Inter', sans-serif", fontSize: '0.9rem', fontWeight: 600, color: '#1a1a2e' },
  totalBox: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'linear-gradient(135deg, #1a1a2e, #0f3460)', borderRadius: '10px', padding: '14px 18px', marginTop: '4px', width: '100%', border: 'none', cursor: 'pointer' },
  totalLabel: { fontFamily: "'Inter', sans-serif", fontSize: '0.95rem', color: '#a8c4e0', fontWeight: 500 },
  totalValor: { fontFamily: "'Playfair Display', serif", fontSize: '1.3rem', color: '#e2b96f', fontWeight: 700 },
};

export default TarjetaPasaje;