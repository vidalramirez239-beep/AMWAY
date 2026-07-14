import React, { useState } from 'react';
import { X, ShoppingCart, Plus, Minus, ExternalLink, Leaf, ShieldCheck, Truck } from 'lucide-react';

export default function ProductDetailModal({ 
  product, 
  onClose, 
  onAddToCart 
}) {
  const [quantity, setQuantity] = useState(1);

  if (!product) return null;

  const handleIncrement = () => setQuantity(prev => prev + 1);
  const handleDecrement = () => {
    if (quantity > 1) setQuantity(prev => prev - 1);
  };

  const handleAdd = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 1100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px'
    }}>
      
      {/* Backdrop */}
      <div 
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(21, 30, 25, 0.45)',
          backdropFilter: 'blur(5px)',
          animation: 'fadeIn 0.2s ease'
        }}
      />

      {/* Modal Card */}
      <div 
        className="animate-fade-in product-modal-card"
        style={{
          position: 'relative',
          backgroundColor: '#ffffff',
          width: '100%',
          maxWidth: '750px',
          maxHeight: '90vh',
          borderRadius: 'var(--border-radius-lg)',
          boxShadow: 'var(--shadow-lg)',
          overflowY: 'auto',
          zIndex: 10
        }}
      >
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: '#ffffff',
            border: '1px solid var(--border-light)',
            cursor: 'pointer',
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '8px',
            borderRadius: '50%',
            transition: 'all 0.2s ease',
            zIndex: 15
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#f0f4f2';
            e.currentTarget.style.color = 'var(--text-main)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#ffffff';
            e.currentTarget.style.color = 'var(--text-muted)';
          }}
        >
          <X size={18} />
        </button>

        {/* Left Side: Product Image Showcase */}
        <div style={{
          backgroundColor: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px',
          borderRight: '1px solid #f0f4f2',
          position: 'relative'
        }}>
          <img 
            src={product.image_url} 
            alt={product.title} 
            style={{
              maxWidth: '100%',
              maxHeight: '320px',
              objectFit: 'contain'
            }}
          />
        </div>

        {/* Right Side: Product Details */}
        <div style={{
          padding: '40px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center'
        }}>
          
          {/* Code */}
          <div style={{ marginBottom: '12px' }}>
            <span className="badge-code" style={{ fontSize: '0.8rem', padding: '4px 10px' }}>
              Código Oficial: {product.code}
            </span>
          </div>

          {/* Title */}
          <h2 style={{
            fontSize: '1.8rem',
            fontWeight: '800',
            color: 'var(--text-main)',
            lineHeight: 1.2,
            marginBottom: '12px'
          }}>
            {product.title}
          </h2>

          {/* Price */}
          <div style={{
            backgroundColor: '#eaf4ee',
            padding: '10px 16px',
            borderRadius: '10px',
            width: 'fit-content',
            marginBottom: '20px'
          }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--primary-dark)', fontWeight: '600', marginRight: '8px' }}>Precio Sugerido:</span>
            <span className="price-tag" style={{ fontSize: '1.5rem' }}>{product.price}</span>
          </div>

          {/* Description */}
          <p style={{
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            marginBottom: '24px'
          }}>
            {product.description || 'Este producto de la línea de nutrición de Amway ofrece un soporte de alta calidad para complementar tu alimentación diaria y promover un estilo de vida saludable y equilibrado.'}
          </p>

          {/* Value Badges */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <Leaf size={14} style={{ color: 'var(--primary-color)' }} />
              <span>Ingredientes cultivados orgánicamente</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <ShieldCheck size={14} style={{ color: 'var(--primary-color)' }} />
              <span>Garantía de Satisfacción del 100%</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <Truck size={14} style={{ color: 'var(--primary-color)' }} />
              <span>Envío rápido disponible en todo el país</span>
            </div>
          </div>

          {/* Quantity and CTA Row */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '24px' }}>
            {/* Quantity Adjuster */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid var(--border-light)',
              borderRadius: '8px',
              backgroundColor: '#f6f8f7',
              height: '46px'
            }}>
              <button 
                onClick={handleDecrement}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '0 12px',
                  height: '100%',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <Minus size={14} />
              </button>
              <span style={{ width: '28px', textAlign: 'center', fontSize: '0.95rem', fontWeight: '700' }}>
                {quantity}
              </span>
              <button 
                onClick={handleIncrement}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '0 12px',
                  height: '100%',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                <Plus size={14} />
              </button>
            </div>

            {/* Add button */}
            <button 
              onClick={handleAdd}
              className="btn-primary"
              style={{
                flexGrow: 1,
                height: '46px',
                borderRadius: '8px',
                justifyContent: 'center',
                fontSize: '0.95rem'
              }}
            >
              <ShoppingCart size={18} />
              Agregar al Carrito
            </button>
          </div>

          {/* External Link */}
          {product.detail_url && (
            <a 
              href={product.detail_url} 
              target="_blank" 
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '0.8rem',
                color: 'var(--primary-color)',
                textDecoration: 'none',
                fontWeight: '600',
                transition: 'color 0.2s ease',
                width: 'fit-content'
              }}
              onMouseEnter={(e) => e.target.style.color = 'var(--primary-light)'}
              onMouseLeave={(e) => e.target.style.color = 'var(--primary-color)'}
            >
              <span>Ver en la Tienda Oficial Amway</span>
              <ExternalLink size={12} />
            </a>
          )}

        </div>

      </div>

      <style>{`
        @media (max-width: 700px) {
          .animate-fade-in {
            grid-template-columns: 1fr !important;
          }
          div[style*="borderRight"] {
            border-right: none !important;
            border-bottom: 1px solid #f0f4f2 !important;
            padding: 30px !important;
          }
        }
      `}</style>
    </div>
  );
}
