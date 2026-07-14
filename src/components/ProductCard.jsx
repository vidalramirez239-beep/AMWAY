import React, { useState } from 'react';
import { Plus, Minus, ShoppingCart, Eye } from 'lucide-react';

export default function ProductCard({ 
  product, 
  onAddToCart, 
  onViewDetail,
  cartItem
}) {
  const [quantity, setQuantity] = useState(1);

  const handleIncrement = () => {
    setQuantity(prev => prev + 1);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1);
    }
  };

  const handleInputChange = (e) => {
    const val = parseInt(e.target.value, 10);
    if (!isNaN(val) && val >= 1) {
      setQuantity(val);
    } else if (e.target.value === '') {
      setQuantity('');
    }
  };

  const handleInputBlur = () => {
    if (quantity === '' || quantity < 1) {
      setQuantity(1);
    }
  };

  const handleAdd = () => {
    const q = quantity === '' ? 1 : quantity;
    onAddToCart(product, q);
    // Reset quantity back to 1 after adding
    setQuantity(1);
  };

  return (
    <article 
      className="animate-fade-in"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderRadius: 'var(--border-radius-md)',
        border: '1px solid var(--border-light)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
        e.currentTarget.style.borderColor = 'rgba(43, 112, 76, 0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
        e.currentTarget.style.borderColor = 'var(--border-light)';
      }}
    >
      {/* Product Code Badge */}
      <div style={{
        position: 'absolute',
        top: '12px',
        left: '12px',
        zIndex: 10
      }}>
        <span className="badge-code">CÓD. {product.code}</span>
      </div>

      {/* Cart Quantity Badge (if already in cart) */}
      {cartItem && (
        <div style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          zIndex: 10,
          backgroundColor: 'var(--primary-color)',
          color: 'white',
          fontSize: '0.7rem',
          fontWeight: '700',
          padding: '2px 8px',
          borderRadius: '20px',
          boxShadow: '0 2px 4px rgba(43,112,76,0.2)'
        }}>
          En Carrito: {cartItem.quantity}
        </div>
      )}

      {/* Image Container with hover overlay */}
      <div 
        style={{
          width: '100%',
          height: '220px',
          overflow: 'hidden',
          backgroundColor: '#ffffff',
          position: 'relative',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderBottom: '1px solid #f0f4f2'
        }}
        onClick={() => onViewDetail(product)}
      >
        <img 
          src={product.image_url} 
          alt={product.title} 
          style={{
            maxWidth: '80%',
            maxHeight: '80%',
            objectFit: 'contain',
            transition: 'transform 0.5s ease'
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.08)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        />
        
        {/* Quick View Overlay on hover */}
        <div className="card-overlay" style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(27, 73, 49, 0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: 0,
          transition: 'opacity 0.25s ease',
          pointerEvents: 'none'
        }}>
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            color: 'var(--primary-dark)',
            padding: '8px 16px',
            borderRadius: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.8rem',
            fontWeight: '600',
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
          }}>
            <Eye size={14} /> Vista Rápida
          </div>
        </div>
      </div>

      {/* Card Info Section */}
      <div style={{
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        flexGrow: 1
      }}>
        
        {/* Title */}
        <h3 
          onClick={() => onViewDetail(product)}
          style={{
            fontSize: '1.05rem',
            fontWeight: '700',
            color: 'var(--text-main)',
            marginBottom: '6px',
            cursor: 'pointer',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}
          onMouseEnter={(e) => e.target.style.color = 'var(--primary-color)'}
          onMouseLeave={(e) => e.target.style.color = 'var(--text-main)'}
        >
          {product.title}
        </h3>

        {/* Description */}
        <p style={{
          fontSize: '0.8rem',
          color: 'var(--text-muted)',
          marginBottom: '16px',
          height: '40px',
          overflow: 'hidden',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          textOverflow: 'ellipsis'
        }}>
          {product.description || 'Sin descripción disponible.'}
        </p>

        {/* Pricing & Cart Action */}
        <div style={{ marginTop: 'auto' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>Precio Sugerido</span>
            <span className="price-tag">{product.price}</span>
          </div>

          {/* Action Row */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'stretch' }}>
            
            {/* Quantity Selector */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid var(--border-light)',
              borderRadius: '8px',
              overflow: 'hidden',
              backgroundColor: '#f6f8f7'
            }}>
              <button 
                onClick={handleDecrement}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '0 8px',
                  height: '38px',
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  color: 'var(--text-muted)'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--primary-color)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
              >
                <Minus size={14} />
              </button>
              
              <input
                type="text"
                value={quantity}
                onChange={handleInputChange}
                onBlur={handleInputBlur}
                style={{
                  width: '32px',
                  height: '38px',
                  border: 'none',
                  textAlign: 'center',
                  fontSize: '0.9rem',
                  fontWeight: '600',
                  color: 'var(--text-main)',
                  backgroundColor: 'transparent',
                  outline: 'none',
                  fontFamily: 'var(--font-body)'
                }}
              />
              
              <button 
                onClick={handleIncrement}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: '0 8px',
                  height: '38px',
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  color: 'var(--text-muted)'
                }}
                onMouseEnter={(e) => e.target.style.color = 'var(--primary-color)'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
              >
                <Plus size={14} />
              </button>
            </div>

            {/* Add to Cart Button */}
            <button 
              onClick={handleAdd}
              className="btn-primary"
              style={{
                flexGrow: 1,
                justifyContent: 'center',
                height: '40px',
                padding: '0 16px',
                borderRadius: '8px'
              }}
            >
              <ShoppingCart size={16} />
              Agregar
            </button>

          </div>
        </div>

      </div>

      <style>{`
        article:hover .card-overlay {
          opacity: 1 !important;
        }
      `}</style>
    </article>
  );
}
