import React from 'react';
import { X, Trash2, ShoppingBag, Plus, Minus, CheckCircle } from 'lucide-react';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onGenerateOrder
}) {
  const [checkoutSuccess, setCheckoutSuccess] = React.useState(false);

  // Form States
  const [customerName, setCustomerName] = React.useState('');
  const [customerPhone, setCustomerPhone] = React.useState('');
  const [deliveryAddress, setDeliveryAddress] = React.useState('');

  // Error States
  const [errorName, setErrorName] = React.useState('');
  const [errorPhone, setErrorPhone] = React.useState('');
  const [errorAddress, setErrorAddress] = React.useState('');

  if (!isOpen) return null;

  // Calculate total price
  const calculateTotal = () => {
    return cart.reduce((total, item) => {
      const priceVal = parseFloat(item.product.price.replace('$', ''));
      return total + (priceVal * item.quantity);
    }, 0).toFixed(2);
  };

  const handleCheckout = () => {
    let isValid = true;

    // Validate Name
    if (!customerName.trim()) {
      setErrorName('El nombre completo es obligatorio.');
      isValid = false;
    } else if (customerName.trim().length < 3) {
      setErrorName('El nombre debe tener al menos 3 caracteres.');
      isValid = false;
    } else {
      setErrorName('');
    }

    // Validate Phone (Format check)
    const phoneRegex = /^\+?[0-9\s\-]{8,15}$/;
    if (!customerPhone.trim()) {
      setErrorPhone('El teléfono de contacto es obligatorio.');
      isValid = false;
    } else if (!phoneRegex.test(customerPhone.trim())) {
      setErrorPhone('Formato de teléfono no válido. Mínimo 8 dígitos.');
      isValid = false;
    } else {
      setErrorPhone('');
    }

    // Validate Address
    if (!deliveryAddress.trim()) {
      setErrorAddress('La dirección de entrega es obligatoria.');
      isValid = false;
    } else if (deliveryAddress.trim().length < 10) {
      setErrorAddress('Ingrese una dirección detallada (mínimo 10 caracteres).');
      isValid = false;
    } else {
      setErrorAddress('');
    }

    if (!isValid) return;

    const totalAmount = calculateTotal();
    
    // Format WhatsApp message
    const orderDetailsText = cart.map(item => 
      `- ${item.quantity}x ${item.product.title} (${item.product.price})`
    ).join('\n');

    // Helper to safely strip accents/diacritics and emojis for robust device delivery
    const cleanText = (str) => {
      return str
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "") // remove accents
        .replace(/[^\x00-\x7F]/g, "");    // remove non-ASCII (including emojis like 📦)
    };

    const rawTemplate = `==================================
       NUEVO PEDIDO - AMWAY SV
==================================
Cliente: ${customerName.trim()}
Telefono: ${customerPhone.trim()}
Entrega en: ${deliveryAddress.trim()}

DETALLE DEL PEDIDO:
${orderDetailsText}

TOTAL: $${totalAmount}
==================================`;

    const textTemplate = cleanText(rawTemplate);

    // Callback to App.jsx to save order and register conversion metrics
    onGenerateOrder({
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      deliveryAddress: deliveryAddress.trim(),
      totalAmount: parseFloat(totalAmount)
    });

    // Deep Link WhatsApp (+503 7142 7941)
    const waUrl = `https://wa.me/50371427941?text=${encodeURIComponent(textTemplate)}`;
    window.open(waUrl, '_blank');

    setCheckoutSuccess(true);
    setTimeout(() => {
      onClearCart();
      setCheckoutSuccess(false);
      onClose();
      // Reset form
      setCustomerName('');
      setCustomerPhone('');
      setDeliveryAddress('');
    }, 2000);
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 1000,
      display: 'flex',
      justifyContent: 'flex-end'
    }}>
      
      {/* Backdrop */}
      <div 
        onClick={onClose}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(21, 30, 25, 0.4)',
          backdropFilter: 'blur(4px)',
          animation: 'fadeIn 0.2s ease'
        }}
      />

      {/* Drawer Panel */}
      <div 
        className="animate-slide-in-right"
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: '440px',
          height: '100%',
          backgroundColor: '#ffffff',
          boxShadow: '-8px 0 32px rgba(21, 30, 25, 0.15)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 10
        }}
      >
        
        {/* Drawer Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '24px',
          borderBottom: '1px solid var(--border-light)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={20} style={{ color: 'var(--primary-color)' }} />
            <h3 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
              Tu Carrito
            </h3>
            <span style={{
              fontSize: '0.8rem',
              backgroundColor: '#eaf4ee',
              color: 'var(--primary-color)',
              fontWeight: '600',
              padding: '2px 8px',
              borderRadius: '20px'
            }}>
              {cart.reduce((sum, item) => sum + item.quantity, 0)} Items
            </span>
          </div>
          
          <button 
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '4px',
              borderRadius: '50%',
              transition: 'background 0.2s ease'
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#f0f4f2'}
            onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
          >
            <X size={20} />
          </button>
        </div>

        {/* Checkout Success Overlay */}
        {checkoutSuccess && (
          <div style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(255,255,255,0.95)',
            zIndex: 20,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            textAlign: 'center',
            animation: 'fadeIn 0.3s ease'
          }}>
            <div style={{ color: 'var(--primary-color)', marginBottom: '16px' }}>
              <CheckCircle size={64} />
            </div>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--text-main)', marginBottom: '8px' }}>
              ¡Redirigiendo a WhatsApp!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '300px' }}>
              Se ha abierto el chat con el pedido formateado. Tu carrito se vaciará en unos segundos.
            </p>
          </div>
        )}

        {/* Drawer Body - Items List & Form */}
        <div style={{
          flexGrow: 1,
          overflowY: 'auto',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px'
        }}>
          {cart.length === 0 ? (
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              color: 'var(--text-muted)',
              gap: '16px'
            }}>
              <ShoppingBag size={48} style={{ strokeWidth: 1, color: '#b2c0b7' }} />
              <p style={{ fontSize: '0.95rem' }}>Tu carrito está vacío.</p>
              <button 
                onClick={onClose}
                className="btn-primary"
                style={{ padding: '8px 20px', borderRadius: '8px', fontSize: '0.88rem' }}
              >
                Volver a la Tienda
              </button>
            </div>
          ) : (
            <>
              {/* Product list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {cart.map((item) => {
                  const priceVal = parseFloat(item.product.price.replace('$', ''));
                  const subtotal = (priceVal * item.quantity).toFixed(2);
                  
                  return (
                    <div 
                      key={item.product.code}
                      style={{
                        display: 'flex',
                        gap: '16px',
                        paddingBottom: '20px',
                        borderBottom: '1px solid var(--border-light)',
                        alignItems: 'center'
                      }}
                    >
                      {/* Thumbnail */}
                      <div style={{
                        width: '70px',
                        height: '70px',
                        border: '1px solid var(--border-light)',
                        borderRadius: '8px',
                        backgroundColor: '#ffffff',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        <img 
                          src={item.product.image_url} 
                          alt={item.product.title} 
                          style={{ maxWidth: '85%', maxHeight: '85%', objectFit: 'contain' }}
                        />
                      </div>

                      {/* Title & Price Info */}
                      <div style={{ flexGrow: 1, minWidth: 0 }}>
                        <h4 style={{
                          fontSize: '0.92rem',
                          fontWeight: '600',
                          color: 'var(--text-main)',
                          marginBottom: '2px',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap'
                        }}>
                          {item.product.title}
                        </h4>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                          CÓD. {item.product.code}
                        </p>
                        
                        {/* Quantity controls */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            border: '1px solid var(--border-light)',
                            borderRadius: '6px',
                            backgroundColor: '#f6f8f7',
                            scale: '0.85',
                            transformOrigin: 'left'
                          }}>
                            <button 
                              onClick={() => onUpdateQuantity(item.product.code, item.quantity - 1)}
                              style={{
                                background: 'none',
                                border: 'none',
                                padding: '4px 6px',
                                cursor: 'pointer',
                                display: 'flex'
                              }}
                            >
                              <Minus size={12} />
                            </button>
                            <span style={{ fontSize: '0.8rem', fontWeight: '600', padding: '0 6px', minWidth: '16px', textAlign: 'center' }}>
                              {item.quantity}
                            </span>
                            <button 
                              onClick={() => onUpdateQuantity(item.product.code, item.quantity + 1)}
                              style={{
                                background: 'none',
                                border: 'none',
                                padding: '4px 6px',
                                cursor: 'pointer',
                                display: 'flex'
                              }}
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Subtotal & Delete */}
                      <div style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-end',
                        gap: '12px'
                      }}>
                        <span style={{ fontSize: '0.92rem', fontWeight: '700', color: 'var(--primary-color)' }}>
                          ${subtotal}
                        </span>
                        <button 
                          onClick={() => onRemoveItem(item.product.code)}
                          style={{
                            background: 'none',
                            border: 'none',
                            color: '#c98a8a',
                            cursor: 'pointer',
                            display: 'flex',
                            padding: '4px',
                            borderRadius: '4px',
                            transition: 'all 0.2s ease'
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.color = '#c62828';
                            e.currentTarget.style.backgroundColor = '#faeded';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.color = '#c98a8a';
                            e.currentTarget.style.backgroundColor = 'transparent';
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                    </div>
                  );
                })}
              </div>

              {/* Delivery Contact Form */}
              <div style={{
                padding: '20px',
                backgroundColor: 'var(--bg-app)',
                borderRadius: 'var(--border-radius-md)',
                border: '1px solid var(--border-light)',
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                marginTop: '12px'
              }}>
                <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: 'var(--text-main)', margin: 0, borderBottom: '1px solid var(--border-light)', paddingBottom: '8px' }}>
                  Información de Envío
                </h4>
                
                {/* Name Field */}
                <div>
                  <label style={{ fontSize: '0.78rem', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. Juan Francisco Pérez"
                    value={customerName}
                    onChange={(e) => { setCustomerName(e.target.value); setErrorName(''); }}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: `1px solid ${errorName ? '#c62828' : 'var(--border-light)'}`,
                      fontSize: '0.88rem',
                      outline: 'none',
                      backgroundColor: '#ffffff'
                    }}
                  />
                  {errorName && (
                    <span style={{ color: '#c62828', fontSize: '0.72rem', marginTop: '4px', display: 'block', fontWeight: '500' }}>
                      {errorName}
                    </span>
                  )}
                </div>

                {/* Phone Field */}
                <div>
                  <label style={{ fontSize: '0.78rem', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                    Teléfono de Contacto *
                  </label>
                  <input
                    type="text"
                    placeholder="Ej. 7142-7941 o +503 7142 7941"
                    value={customerPhone}
                    onChange={(e) => { setCustomerPhone(e.target.value); setErrorPhone(''); }}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: `1px solid ${errorPhone ? '#c62828' : 'var(--border-light)'}`,
                      fontSize: '0.88rem',
                      outline: 'none',
                      backgroundColor: '#ffffff'
                    }}
                  />
                  {errorPhone && (
                    <span style={{ color: '#c62828', fontSize: '0.72rem', marginTop: '4px', display: 'block', fontWeight: '500' }}>
                      {errorPhone}
                    </span>
                  )}
                </div>

                {/* Address Field */}
                <div>
                  <label style={{ fontSize: '0.78rem', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                    Dirección de Entrega *
                  </label>
                  <textarea
                    placeholder="Ej. Calle El Mirador, Col. Escalón, Edificio Miramonte Apto 3B, San Salvador"
                    value={deliveryAddress}
                    onChange={(e) => { setDeliveryAddress(e.target.value); setErrorAddress(''); }}
                    rows={3}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '8px',
                      border: `1px solid ${errorAddress ? '#c62828' : 'var(--border-light)'}`,
                      fontSize: '0.88rem',
                      outline: 'none',
                      resize: 'none',
                      fontFamily: 'var(--font-body)',
                      backgroundColor: '#ffffff'
                    }}
                  />
                  {errorAddress && (
                    <span style={{ color: '#c62828', fontSize: '0.72rem', marginTop: '4px', display: 'block', fontWeight: '500' }}>
                      {errorAddress}
                    </span>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Drawer Footer - Price Summary */}
        {cart.length > 0 && (
          <div style={{
            padding: '24px',
            borderTop: '1px solid var(--border-light)',
            backgroundColor: '#f6f8f7',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <span>Subtotal</span>
              <span style={{ color: 'var(--text-main)', fontWeight: '500' }}>${calculateTotal()}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <span>Envío (El Salvador)</span>
              <span style={{ color: 'var(--primary-color)', fontWeight: '600' }}>Gratis</span>
            </div>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: '700', borderTop: '1px dashed #cbd3ce', paddingTop: '12px', color: 'var(--text-main)' }}>
              <span>Total Estimado</span>
              <span style={{ color: 'var(--primary-color)' }}>${calculateTotal()}</span>
            </div>

            <button 
              onClick={handleCheckout}
              className="btn-primary"
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: '10px',
                justifyContent: 'center',
                fontSize: '1rem',
                fontWeight: '600',
                marginTop: '8px'
              }}
            >
              Enviar Pedido por WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
