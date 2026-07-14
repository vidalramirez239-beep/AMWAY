import React, { useState } from 'react';
import { Filter, SortAsc, DollarSign, RefreshCw, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';

export default function Sidebar({
  selectedCategory,
  setSelectedCategory,
  priceRange,
  setPriceRange,
  sortBy,
  setSortBy,
  resetFilters,
  categories,
  totalCount
}) {
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  return (
    <aside style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
      height: 'fit-content',
      position: 'sticky',
      top: '112px'
    }}>
      
      {/* Search status for context */}
      <div className="glass-card" style={{
        padding: '20px',
        borderRadius: 'var(--border-radius-md)',
        boxShadow: 'var(--shadow-sm)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Sparkles size={16} style={{ color: 'var(--primary-color)' }} />
          <h3 style={{ fontSize: '0.95rem', color: 'var(--text-main)', margin: 0 }}>Catálogo Nutrición</h3>
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Mostrando <strong style={{ color: 'var(--primary-color)' }}>{totalCount}</strong> productos listos para entrega en El Salvador.
        </p>
      </div>

      {/* Mobile Toggle Button */}
      <button 
        className="mobile-filter-toggle" 
        onClick={() => setShowMobileFilters(!showMobileFilters)}
        style={{
          width: '100%',
          padding: '12px 16px',
          backgroundColor: showMobileFilters ? 'var(--primary-dark)' : 'var(--primary-color)',
          color: 'white',
          border: 'none',
          borderRadius: 'var(--border-radius-sm)',
          fontFamily: 'var(--font-headings)',
          fontWeight: '600',
          cursor: 'pointer',
          display: 'none', // Controlled by CSS media queries
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          fontSize: '0.9rem',
          boxShadow: 'var(--shadow-sm)',
          transition: 'all 0.25s ease'
        }}
      >
        <Filter size={16} />
        <span>{showMobileFilters ? 'Ocultar Filtros' : 'Filtrar y Ordenar'}</span>
        {showMobileFilters ? <ChevronUp size={16} style={{ marginLeft: 'auto' }} /> : <ChevronDown size={16} style={{ marginLeft: 'auto' }} />}
      </button>

      {/* Filter Options */}
      <div 
        className={`sidebar-filters-content ${showMobileFilters ? 'open' : ''}`}
        style={{
          backgroundColor: 'var(--bg-card)',
          padding: '24px',
          borderRadius: 'var(--border-radius-md)',
          border: '1px solid var(--border-light)',
          boxShadow: 'var(--shadow-sm)',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px'
        }}>
        
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-light)', paddingBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)' }}>
            <Filter size={18} style={{ color: 'var(--primary-color)' }} />
            <h3 style={{ fontSize: '1rem', fontWeight: '600', margin: 0 }}>Filtros</h3>
          </div>
          <button 
            onClick={resetFilters}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              fontSize: '0.75rem',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              cursor: 'pointer',
              transition: 'color 0.2s ease'
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--primary-color)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--text-muted)'}
          >
            <RefreshCw size={12} />
            Limpiar
          </button>
        </div>

        {/* Categories Section */}
        <div>
          <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '12px', fontWeight: '700' }}>
            Marcas & Líneas
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 14px',
                  borderRadius: 'var(--border-radius-sm)',
                  border: 'none',
                  backgroundColor: selectedCategory === cat.id ? 'var(--primary-color)' : 'transparent',
                  color: selectedCategory === cat.id ? 'var(--text-light)' : 'var(--text-main)',
                  textAlign: 'left',
                  fontSize: '0.88rem',
                  fontWeight: selectedCategory === cat.id ? '600' : '400',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  if (selectedCategory !== cat.id) {
                    e.currentTarget.style.backgroundColor = 'rgba(43, 112, 76, 0.05)';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedCategory !== cat.id) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }
                }}
              >
                <span>{cat.name}</span>
                <span style={{
                  fontSize: '0.75rem',
                  backgroundColor: selectedCategory === cat.id ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.05)',
                  color: selectedCategory === cat.id ? 'white' : 'var(--text-muted)',
                  padding: '2px 6px',
                  borderRadius: '6px'
                }}>
                  {cat.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Price Filter Section */}
        <div>
          <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '12px', fontWeight: '700' }}>
            Rango de Precio
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {[
              { id: 'all', label: 'Todos los precios' },
              { id: 'under-15', label: 'Menos de $15.00' },
              { id: '15-30', label: '$15.00 a $30.00' },
              { id: 'over-30', label: 'Más de $30.00' }
            ].map((range) => (
              <label 
                key={range.id} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '10px', 
                  fontSize: '0.88rem', 
                  cursor: 'pointer',
                  padding: '6px 4px',
                  borderRadius: '6px',
                  transition: 'background 0.2s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f6f8f7'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <input
                  type="radio"
                  name="priceRange"
                  checked={priceRange === range.id}
                  onChange={() => setPriceRange(range.id)}
                  style={{
                    accentColor: 'var(--primary-color)',
                    width: '16px',
                    height: '16px',
                    cursor: 'pointer'
                  }}
                />
                <span style={{ 
                  color: priceRange === range.id ? 'var(--primary-color)' : 'var(--text-main)',
                  fontWeight: priceRange === range.id ? '500' : '400'
                }}>
                  {range.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Sort Section */}
        <div>
          <h4 style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', marginBottom: '12px', fontWeight: '700' }}>
            <SortAsc size={14} /> Ordenar por
          </h4>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: 'var(--border-radius-sm)',
              border: '1px solid var(--border-light)',
              backgroundColor: '#f6f8f7',
              fontSize: '0.88rem',
              color: 'var(--text-main)',
              outline: 'none',
              fontFamily: 'var(--font-body)',
              cursor: 'pointer',
              transition: 'border-color 0.2s ease'
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--primary-color)'}
            onBlur={(e) => e.target.style.borderColor = 'var(--border-light)'}
          >
            <option value="default">Relevancia</option>
            <option value="price-asc">Precio: Menor a Mayor</option>
            <option value="price-desc">Precio: Mayor a Menor</option>
            <option value="name-asc">Nombre: A - Z</option>
            <option value="name-desc">Nombre: Z - A</option>
          </select>
        </div>
        
      </div>
    </aside>
  );
}
