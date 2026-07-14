import React, { useState, useMemo } from 'react';
import productsData from './data/products.json';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import ProductGrid from './components/ProductGrid';
import CartDrawer from './components/CartDrawer';
import ProductDetailModal from './components/ProductDetailModal';
import Footer from './components/Footer';
import { Leaf, Award, ShieldAlert, Sparkles, Compass } from 'lucide-react';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  // Cart State: [{ product, quantity }]
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Detail Modal State
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Dynamic branding categorization
  const productsWithBrand = useMemo(() => {
    return productsData.map(p => {
      const isXS = p.title.toLowerCase().includes('xs');
      return {
        ...p,
        brand: isXS ? 'xs' : 'nutrilite'
      };
    });
  }, []);

  // Compute category counts dynamically
  const categories = useMemo(() => {
    const counts = { all: 0, nutrilite: 0, xs: 0 };
    productsWithBrand.forEach(p => {
      counts.all++;
      if (p.brand === 'xs') counts.xs++;
      else counts.nutrilite++;
    });
    return [
      { id: 'all', name: 'Todos los productos', count: counts.all },
      { id: 'nutrilite', name: 'Nutrilite™', count: counts.nutrilite },
      { id: 'xs', name: 'XS™ Sports Nutrition', count: counts.xs }
    ];
  }, [productsWithBrand]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...productsWithBrand];

    // Search filter (name or code)
    if (searchTerm.trim() !== '') {
      const query = searchTerm.toLowerCase();
      result = result.filter(p =>
        p.title.toLowerCase().includes(query) ||
        p.code.includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.brand === selectedCategory);
    }

    // Price range filter
    if (priceRange !== 'all') {
      result = result.filter(p => {
        const priceVal = parseFloat(p.price.replace('$', ''));
        if (priceRange === 'under-15') return priceVal < 15.00;
        if (priceRange === '15-30') return priceVal >= 15.00 && priceVal <= 30.00;
        if (priceRange === 'over-30') return priceVal > 30.00;
        return true;
      });
    }

    // Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => {
        const pA = parseFloat(a.price.replace('$', ''));
        const pB = parseFloat(b.price.replace('$', ''));
        return pA - pB;
      });
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => {
        const pA = parseFloat(a.price.replace('$', ''));
        const pB = parseFloat(b.price.replace('$', ''));
        return pB - pA;
      });
    } else if (sortBy === 'name-asc') {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'name-desc') {
      result.sort((a, b) => b.title.localeCompare(a.title));
    }

    return result;
  }, [productsWithBrand, searchTerm, selectedCategory, priceRange, sortBy]);

  // Cart operations
  const handleAddToCart = (product, quantity) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.product.code === product.code);
      if (existingItem) {
        return prevCart.map(item =>
          item.product.code === product.code
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
    // Open cart drawer so user sees item was added
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (code, quantity) => {
    if (quantity <= 0) {
      handleRemoveCartItem(code);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.product.code === code
          ? { ...item, quantity }
          : item
      )
    );
  };

  const handleRemoveCartItem = (code) => {
    setCart(prevCart => prevCart.filter(item => item.product.code !== code));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleGenerateOrder = (orderInfo) => {
    // No-op: analytics metrics panel has been removed per SEO specifications.
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setPriceRange('all');
    setSortBy('default');
  };

  const cartCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      {/* Hero Banner Section */}
      <section style={{
        background: 'linear-gradient(135deg, #1b4931 0%, #2e7d32 100%)',
        color: '#ffffff',
        padding: '60px 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Leaf Graphic Background elements */}
        <div style={{
          position: 'absolute',
          right: '5%',
          top: '10%',
          opacity: 0.08,
          transform: 'rotate(15deg)',
          pointerEvents: 'none'
        }}>
          <Leaf size={260} />
        </div>

        <div className="container">
          <div style={{ maxWidth: '640px', position: 'relative', zIndex: 2 }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              backgroundColor: 'rgba(255,255,255,0.1)',
              width: 'fit-content',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '0.8rem',
              fontWeight: '600',
              marginBottom: '16px',
              border: '1px solid rgba(255,255,255,0.15)'
            }}>
              <Sparkles size={14} style={{ color: 'var(--accent-light)' }} />
              <span>RAMIREZ BLANCO VIDAL FRANCISCO</span>
            </div>

            <h1 style={{
              fontFamily: 'var(--font-headings)',
              fontSize: '2.5rem',
              fontWeight: '800',
              lineHeight: '1.15',
              marginBottom: '16px',
              letterSpacing: '-0.02em'
            }}>
              Distribuidor Autorizado Amway | RAMIREZ BLANCO VIDAL FRANCISCO
            </h1>

            <p style={{
              fontSize: '1rem',
              color: '#aed1be',
              lineHeight: '1.6',
              marginBottom: '28px',
              fontWeight: '300'
            }}>
              Combina lo mejor de la ciencia y la naturaleza. Descubre las líneas oficiales de <strong style={{ color: 'white' }}>Nutrilite™</strong> y <strong style={{ color: 'white' }}>XS™ Energy</strong> en El Salvador. Adquiere tus suplementos orgánicos directamente por WhatsApp.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.05)', padding: '8px 16px', borderRadius: '8px' }}>
                <Award size={16} style={{ color: 'var(--accent-light)' }} />
                <span>Marca N° 1 de Suplementos</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.05)', padding: '8px 16px', borderRadius: '8px' }}>
                <Compass size={16} style={{ color: 'var(--accent-light)' }} />
                <span>Ingredientes Trazables</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid Section */}
      <main className="container" style={{ flexGrow: 1 }}>
        <div className="grid-layout">

          {/* Left Column: Sidebar Filters */}
          <Sidebar
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            priceRange={priceRange}
            setPriceRange={setPriceRange}
            sortBy={sortBy}
            setSortBy={setSortBy}
            resetFilters={handleResetFilters}
            categories={categories}
            totalCount={filteredProducts.length}
          />

          {/* Right Column: Catalog Grid */}
          <div>
            {/* Search result summary (visible if filtering) */}
            {(searchTerm || selectedCategory !== 'all' || priceRange !== 'all') && (
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: '#ffffff',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--border-radius-sm)',
                padding: '12px 20px',
                marginBottom: '20px',
                fontSize: '0.85rem'
              }}>
                <span style={{ color: 'var(--text-muted)' }}>
                  Filtrado por:{' '}
                  {searchTerm && <strong>"Buscar: {searchTerm}" </strong>}
                  {selectedCategory !== 'all' && <strong>Marca: {selectedCategory === 'xs' ? 'XS' : 'Nutrilite'} </strong>}
                  {priceRange !== 'all' && (
                    <strong>
                      Precio:{' '}
                      {priceRange === 'under-15' && 'Menos de $15'}
                      {priceRange === '15-30' && '$15 a $30'}
                      {priceRange === 'over-30' && 'Más de $30'}{' '}
                    </strong>
                  )}
                </span>

                <button
                  onClick={handleResetFilters}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--primary-color)',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontSize: '0.85rem'
                  }}
                >
                  Restablecer
                </button>
              </div>
            )}

            <ProductGrid
              products={filteredProducts}
              onAddToCart={handleAddToCart}
              onViewDetail={setSelectedProduct}
              cart={cart}
              onResetFilters={handleResetFilters}
            />
          </div>

        </div>
      </main>

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onGenerateOrder={handleGenerateOrder}
      />

      {/* Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
