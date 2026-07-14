import { ShoppingBag, Search, Compass, Leaf, Heart } from 'lucide-react';

export default function Header({ 
  searchTerm, 
  setSearchTerm, 
  cartCount, 
  onCartClick 
}) {
  return (
    <header className="glass-header">
      <div className="container header-content-wrapper">
        
        {/* Logo / Branding */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--primary-color), var(--primary-light))',
            width: '40px',
            height: '40px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontWeight: 'bold',
            fontFamily: 'var(--font-headings)',
            fontSize: '1.2rem',
            boxShadow: '0 4px 10px rgba(43, 112, 76, 0.2)'
          }}>
            A
          </div>
          <div>
            <div style={{ fontSize: '1.3rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '4px', margin: 0, fontWeight: '700', fontFamily: 'var(--font-headings)' }}>
              AMWAY <span style={{ fontWeight: '300', fontSize: '0.9rem', color: 'var(--primary-color)', background: '#eaf4ee', padding: '2px 8px', borderRadius: '20px' }}>Nutrilite</span>
            </div>
            <p style={{ fontSize: '0.65rem', color: 'var(--text-muted)', letterSpacing: '0.1em', marginTop: '-2px', textTransform: 'uppercase' }}>El Salvador - Catálogo</p>
          </div>
        </div>

        {/* Search Bar */}
        <div className="header-search-container">
          <input
            type="text"
            placeholder="Buscar productos por nombre o código..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 16px 12px 46px',
              borderRadius: 'var(--border-radius-sm)',
              border: '1px solid var(--border-light)',
              backgroundColor: '#f6f8f7',
              fontSize: '0.9rem',
              color: 'var(--text-main)',
              fontFamily: 'var(--font-body)',
              outline: 'none',
              transition: 'all 0.2s ease',
              boxShadow: 'var(--shadow-inset)'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'var(--primary-color)';
              e.target.style.backgroundColor = '#ffffff';
              e.target.style.boxShadow = '0 0 0 3px rgba(43, 112, 76, 0.15)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'var(--border-light)';
              e.target.style.backgroundColor = '#f6f8f7';
              e.target.style.boxShadow = 'var(--shadow-inset)';
            }}
          />
          <Search 
            size={18} 
            style={{ 
              position: 'absolute', 
              left: '16px', 
              top: '50%', 
              transform: 'translateY(-50%)', 
              color: 'var(--text-muted)' 
            }} 
          />
        </div>

        {/* Quick Info & Cart Trigger */}
        <div className="header-right-side">
          
          {/* Decorative badges */}
          <div className="nav-badges" style={{ display: 'flex', gap: '16px', color: 'var(--text-muted)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', cursor: 'pointer' }}>
              <Leaf size={16} style={{ color: 'var(--primary-color)' }} />
              <span className="nav-label">100% Orgánico</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', cursor: 'pointer' }}>
              <Compass size={16} style={{ color: 'var(--accent-color)' }} />
              <span className="nav-label">Línea Nutrición</span>
            </div>
          </div>
          {/* Cart Icon Button */}
          <button 
            onClick={onCartClick}
            style={{
              position: 'relative',
              background: '#ffffff',
              border: '1px solid var(--border-light)',
              borderRadius: '12px',
              padding: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.25s ease',
              boxShadow: 'var(--shadow-sm)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--primary-light)';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = 'var(--shadow-md)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-light)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
            }}
          >
            <ShoppingBag size={22} style={{ color: 'var(--primary-color)' }} />
            
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-6px',
                right: '-6px',
                backgroundColor: 'var(--accent-color)',
                color: 'var(--primary-dark)',
                fontSize: '0.75rem',
                fontWeight: '700',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 5px rgba(229, 169, 59, 0.4)',
                animation: 'fadeIn 0.2s ease forwards'
              }}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
      
      {/* Styles for mobile responsivity injected directly */}
      <style>{`
        @media (min-width: 650px) {
          .header-search-container {
            display: block !important;
          }
        }
        @media (max-width: 768px) {
          .nav-badges {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
