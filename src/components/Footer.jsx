import React from 'react';
import { Leaf, Info } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--bg-footer)',
      color: '#cbd3ce',
      padding: '56px 0 24px 0',
      borderTop: '4px solid var(--primary-color)',
      fontSize: '0.85rem'
    }}>
      <div className="container">

        {/* Upper Footer Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '40px',
          marginBottom: '48px'
        }}>

          {/* Brand Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{
                background: 'linear-gradient(135deg, var(--primary-color), var(--primary-light))',
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 'bold',
                fontSize: '1rem'
              }}>
                A
              </div>
              <h3 style={{ color: '#ffffff', fontSize: '1.15rem', fontWeight: '700', margin: 0 }}>
                AMWAY <span style={{ fontWeight: '300', fontSize: '0.8rem', color: 'var(--primary-light)' }}>El Salvador</span>
              </h3>
            </div>
            <p style={{ color: '#8b9b92', lineHeight: '1.6' }}>
              Catálogo de productos de Nutrición de Amway. Distribuidor Autorizado: RAMIREZ BLANCO VIDAL FRANCISCO.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '20px', fontWeight: '700' }}>
              Enlaces Rápidos
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px', padding: 0 }}>
              {['Línea Nutrilite', 'Línea XS Energy', 'Ver Carrito', 'Restablecer Catálogo'].map((link) => (
                <li key={link}>
                  <span style={{
                    color: '#8b9b92',
                    textDecoration: 'none',
                    cursor: 'pointer',
                    transition: 'color 0.2s ease'
                  }}
                    onMouseEnter={(e) => e.target.style.color = '#ffffff'}
                    onMouseLeave={(e) => e.target.style.color = '#8b9b92'}
                  >
                    {link}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Site status */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '20px', fontWeight: '700' }}>
              Información Oficial
            </h4>
            <p style={{ color: '#8b9b92', lineHeight: '1.6', marginBottom: '12px' }}>
              Los datos mostrados corresponden a la tienda oficial en San Salvador, El Salvador.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-light)' }}>
              <Leaf size={14} />
              <span>Garantía Nutrilite Orgánica</span>
            </div>
          </div>

        </div>

        {/* Disclaimer Notice */}
        <div style={{
          backgroundColor: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '8px',
          padding: '16px 20px',
          display: 'flex',
          gap: '12px',
          alignItems: 'flex-start',
          marginBottom: '32px'
        }}>
          <Info size={18} style={{ color: 'var(--accent-color)', flexShrink: 0, marginTop: '2px' }} />
          <p style={{ color: '#8b9b92', margin: 0, fontSize: '0.78rem', lineHeight: '1.5' }}>
            <strong>Aviso:</strong> Este sitio web solo muestra los productos que distribuye el proveedor RAMIREZ BLANCO VIDAL FRANCISCO.
          </p>
        </div>

        {/* Lower Footer */}
        <div style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          paddingTop: '24px',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '16px',
          color: '#8b9b92',
          fontSize: '0.78rem'
        }}>
          <div style={{ display: 'flex', gap: '20px' }}>
            <span>Términos de Demostración</span>
            <span>Política de Privacidad</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
