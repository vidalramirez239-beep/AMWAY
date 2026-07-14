import React from 'react';
import ProductCard from './ProductCard';
import { HelpCircle } from 'lucide-react';

export default function ProductGrid({ 
  products, 
  onAddToCart, 
  onViewDetail,
  cart,
  onResetFilters
}) {
  if (products.length === 0) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '64px 32px',
        backgroundColor: 'var(--bg-card)',
        borderRadius: 'var(--border-radius-md)',
        border: '1px solid var(--border-light)',
        textAlign: 'center',
        boxShadow: 'var(--shadow-sm)',
        animation: 'fadeIn 0.3s ease'
      }}>
        <div style={{
          backgroundColor: '#fbeee6',
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--accent-dark)',
          marginBottom: '20px'
        }}>
          <HelpCircle size={32} />
        </div>
        <h3 style={{ fontSize: '1.2rem', color: 'var(--text-main)', marginBottom: '8px' }}>
          No se encontraron productos
        </h3>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '360px', marginBottom: '24px' }}>
          Intenta ajustar los filtros de búsqueda o cambia la categoría para explorar otros productos de la línea.
        </p>
        <button 
          onClick={onResetFilters}
          className="btn-secondary"
          style={{ padding: '8px 20px', borderRadius: '8px' }}
        >
          Restablecer todos los filtros
        </button>
      </div>
    );
  }

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
      gap: '24px',
      paddingBottom: '40px'
    }}>
      {products.map((product) => {
        // Find if this product is already in the cart to pass quantity info
        const cartItem = cart.find(item => item.product.code === product.code);
        
        return (
          <ProductCard
            key={product.code || product.index}
            product={product}
            onAddToCart={onAddToCart}
            onViewDetail={onViewDetail}
            cartItem={cartItem}
          />
        );
      })}
    </div>
  );
}
