import React, { useState, useEffect } from 'react';
import { styles } from './styles';
import { 
  getCurrentUser, setCurrentUser, getProducts, 
  loginUser, signupUser, getUsers, getOrders, addOrder, setProducts, setCart
} from './utils';

export const Home = ({ navigate, products }) => (
  <div>
    <section style={{ ...styles.hero, backgroundImage: `url(https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1600)` }}>
      <div className="hero-overlay" style={styles.heroOverlay}>
        <div className="hero-content" style={styles.heroContent}>
          <span style={styles.badge}>EST. 2026</span>
          <h2 style={styles.heroTitle}>Architecting <br/>Inner Harmony</h2>
          <p style={styles.heroSub}>Bespoke interior solutions that blend contemporary minimalism with functional luxury.</p>
          <div className="hero-btns" style={styles.heroBtns}>
            <button style={styles.primaryBtn} onClick={() => navigate('gallery')}>Explore Work</button>
            <button style={styles.secondaryBtn} onClick={() => navigate('shop')}>Shop Objects</button>
          </div>
        </div>
      </div>
    </section>

    <section className="content-section" style={styles.contentSection}>
      <div className="dual-grid" style={styles.dualGrid}>
        <div style={styles.textContent}>
          <span style={styles.smallCap}>Our Philosophy</span>
          <h3 style={styles.subTitle}>Modernity in <br/>Every Detail.</h3>
          <p style={styles.descriptionText}>We believe that your surroundings directly impact your well-being. Our designs are not just about aesthetics; they are about creating a sanctuary where you can truly be yourself.</p>
          <button style={styles.outlineBtn} onClick={() => navigate('contact')}>Consultation</button>
        </div>
        <div className="image-content" style={{ ...styles.imageContent, backgroundImage: `url(https://nestasia.in/cdn/shop/collections/decor_d8e4a2ed-b375-4f3e-9ee4-d896c78ec766.webp?v=1765541682)` }}></div>
      </div>
    </section>

    <section className="product-highlight" style={styles.productHighlight}>
      <h3 style={styles.centeredTitle}>Essential Curation</h3>
      <div className="product-strip" style={styles.productStrip}>
        {products.slice(0, 3).map(p => (
          <div key={p.id} style={styles.stripCard} onClick={() => navigate('product', { id: p.id })}>
            <img src={p.image} alt={p.name} style={styles.stripImg} />
            <h4 style={styles.stripName}>{p.name}</h4>
            <p style={styles.stripPrice}>${p.price}</p>
          </div>
        ))}
      </div>
    </section>
  </div>
);

export const Shop = ({ products, addToCart, navigate }) => (
  <section className="page-padding" style={styles.pagePadding}>
    <h2 style={styles.sectionTitle}>Curated Collection</h2>
    <div style={styles.productGrid}>
      {products.map(p => (
        <div key={p.id} style={styles.productCard}>
          <div className="product-card-img" style={{ ...styles.productImg, backgroundImage: `url(${p.image})`, cursor: 'pointer' }} onClick={() => navigate('product', { id: p.id })}>
            <button className="add-to-cart" style={styles.addToCartBtn} onClick={(e) => { e.stopPropagation(); addToCart(p); }}>Add to Cart</button>
          </div>
          <div style={{ ...styles.productMeta, cursor: 'pointer' }} onClick={() => navigate('product', { id: p.id })}>
            <h4 style={styles.itemName}>{p.name}</h4>
            <span style={styles.itemCategory}>{p.category}</span>
            <p style={styles.itemPrice}>${p.price}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export const Gallery = () => (
  <section className="page-padding" style={styles.pagePadding}>
    <h2 style={styles.sectionTitle}>Selected Work</h2>
    <div className="masonry-grid" style={styles.masonryGrid}>
      {[
        { img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=800", title: 'Nordic Kitchen', category: 'Residential' },
        { img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800", title: 'Urban Loft', category: 'Residential' },
        { img: "https://images.unsplash.com/photo-1505693419148-ad30b3873857?auto=format&fit=crop&q=80&w=800", title: 'Minimalist Suite', category: 'Commercial' },
        { img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800", title: 'Executive Office', category: 'Commercial' }
      ].map((item, i) => (
        <div key={i} className="gallery-card" style={styles.galleryCard}>
          <div style={{ ...styles.galleryImg, backgroundImage: `url(${item.img})` }}>
            <div className="card-hover" style={styles.cardHover}>
              <span style={styles.cardCategory}>{item.category}</span>
              <h4 style={styles.cardTitle}>{item.title}</h4>
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export const Contact = ({ showToast }) => {
  const [sent, setSent] = useState(false);
  return (
    <section className="page-padding" style={styles.pagePadding}>
      <div className="contact-wrapper" style={styles.contactWrapper}>
        <div style={styles.contactInfo}>
          <h2 style={styles.contactTitle}>Let's start your transformation.</h2>
          <p>Contact us for bespoke design services or product inquiries.</p>
        </div>
        <form style={styles.contactForm} onSubmit={(e) => { e.preventDefault(); setSent(true); showToast('Message sent successfully!') }}>
          {sent ? (
            <div style={styles.successMsg}>Success. Our team will contact you.</div>
          ) : (
            <>
              <input type="text" placeholder="Name" style={styles.darkInput} required />
              <input type="email" placeholder="Email Address" style={styles.darkInput} required />
              <textarea placeholder="Tell us more..." style={{ ...styles.darkInput, height: '150px' }} required></textarea>
              <button style={styles.submitBtn}>Submit</button>
            </>
          )}
        </form>
      </div>
    </section>
  );
};

export const ProductDetails = ({ params, products, addToCart, navigate }) => {
  const product = products.find(p => p.id === parseInt(params.id));
  if (!product) return <div style={styles.pagePadding}>Product not found</div>;

  return (
    <section className="page-padding" style={styles.pagePadding}>
      <div className="details-grid" style={styles.detailsGrid}>
        <img src={product.image} alt={product.name} style={styles.detailsImg} />
        <div style={styles.detailsMeta}>
          <span style={styles.itemCategory}>{product.category}</span>
          <h2 style={styles.detailsName}>{product.name}</h2>
          <span style={styles.detailsPrice}>${product.price}</span>
          <p style={styles.detailsDesc}>{product.description}</p>
          <div style={styles.actionBtns}>
            <button style={styles.primaryBtn} onClick={() => addToCart(product)}>Add to Cart</button>
            <button style={styles.buyNowBtn} onClick={() => { addToCart(product); navigate('checkout'); }}>Buy Now</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Login = ({ navigate, setCurrentUser, showToast }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const adminEmail = import.meta.env.VITE_ADMIN_EMAIL || 'admin@homedeco.com';
    const adminPassword = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123';

    if (email === adminEmail && password === adminPassword) {
      const admin = { email, role: 'admin', name: 'Admin' };
      setCurrentUser(admin);
      localStorage.setItem('currentUser', JSON.stringify(admin));
      showToast('Logged in as Admin');
      navigate('admin');
      return;
    }

    const user = loginUser(email, password);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('currentUser', JSON.stringify(user));
      showToast(`Welcome back, ${user.name}`);
      navigate('dashboard');
    } else {
      showToast('Invalid credentials');
    }
  };

  return (
    <section className="auth-split" style={styles.authSplit}>
      <div className="auth-image-side" style={{ ...styles.authImageSide, backgroundImage: `url(https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&q=80&w=1200)` }}></div>
      <div style={styles.authFormSide}>
        <h2 style={styles.authTitle}>Welcome Back</h2>
        <p style={styles.authSub}>Please enter your details to access your account.</p>
        <form style={styles.authForm} onSubmit={handleSubmit}>
          <input type="email" placeholder="Email Address" style={styles.darkInput} value={email} onChange={e => setEmail(e.target.value)} required />
          <div style={styles.passwordWrapper}>
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Password" 
              style={{ ...styles.darkInput, width: '100%', boxSizing: 'border-box' }} 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
            />
            <button 
              type="button" 
              style={styles.passwordToggle} 
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          <button style={styles.submitBtn}>SIGN IN</button>
        </form>
        <p style={styles.authLink} onClick={() => navigate('signup')}>New to Homedeco? Create an account</p>
      </div>
    </section>
  );
};

export const Signup = ({ navigate, setCurrentUser, showToast }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newUser = signupUser({ name, email, password, role: 'user' });
    if (newUser) {
      setCurrentUser(newUser);
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      showToast('Account created successfully!');
      navigate('dashboard');
    } else {
      showToast('Signup failed (user might already exist)');
    }
  };

  return (
    <section className="auth-split" style={styles.authSplit}>
      <div className="auth-image-side" style={{ ...styles.authImageSide, backgroundImage: `url(https://decormatters-blog-uploads.s3.amazonaws.com/colorful_indoor_plants_decor_idea_f115268093.jpg)` }}></div>
      <div style={styles.authFormSide}>
        <h2 style={styles.authTitle}>Join Homedeco</h2>
        <p style={styles.authSub}>Create an account to start your design journey with us.</p>
        <form style={styles.authForm} onSubmit={handleSubmit}>
          <input type="text" placeholder="Full Name" style={styles.darkInput} value={name} onChange={e => setName(e.target.value)} required />
          <input type="email" placeholder="Email Address" style={styles.darkInput} value={email} onChange={e => setEmail(e.target.value)} required />
          <div style={styles.passwordWrapper}>
            <input 
              type={showPassword ? "text" : "password"} 
              placeholder="Password" 
              style={{ ...styles.darkInput, width: '100%', boxSizing: 'border-box' }} 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
              required 
            />
            <button 
              type="button" 
              style={styles.passwordToggle} 
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          <button style={styles.submitBtn}>CREATE ACCOUNT</button>
        </form>
        <p style={styles.authLink} onClick={() => navigate('login')}>Already have an account? Sign in</p>
      </div>
    </section>
  );
};

export const Checkout = ({ cart, navigate, showToast, setCart: updateGlobalCart }) => {
  const [step, setStep] = useState('info'); // info, success
  const [email, setEmail] = useState('');
  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const shipping = 50;
  const total = subtotal + shipping;

  const handlePaystackPayment = () => {
    const handler = window.PaystackPop.setup({
      key: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY || 'pk_test_xxxxxxxxxxxxxxxxxxxxxxxx',
      email: email,
      amount: total * 100, // Amount in kobo/cents
      currency: 'USD',
      callback: (response) => {
        console.log('Payment successful', response);
        addOrder({ items: cart, total, email, status: 'Processing' });
        updateGlobalCart([]);
        setCart([]); // local sync if needed, though we use updateGlobalCart
        showToast('Payment successful! Order placed.');
        setStep('success');
      },
      onClose: () => {
        showToast('Transaction cancelled');
      },
    });
    handler.openIframe();
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    handlePaystackPayment();
  };

  if (step === 'success') {
    return (
      <section className="page-padding" style={styles.checkoutPage}>
        <div style={styles.checkoutSuccess}>
          <h2 style={styles.successTitle}>Thank You.</h2>
          <p style={styles.successSub}>Your order has been received and is being processed by our curators.</p>
          <button style={styles.primaryBtn} onClick={() => navigate('shop')}>Continue Shopping</button>
        </div>
      </section>
    );
  }

  return (
    <section className="page-padding" style={styles.checkoutPage}>
      <h2 style={styles.sectionTitle}>Checkout</h2>
      {cart.length === 0 ? (
        <div style={{ textAlign: 'center' }}>
          <p>Your bag is empty.</p>
          <button style={styles.outlineBtn} onClick={() => navigate('shop')}>Return to Shop</button>
        </div>
      ) : (
        <div className="checkout-grid" style={styles.checkoutGrid}>
          <div style={styles.checkoutMain}>
            <form onSubmit={handleCheckout}>
              <div style={styles.checkoutSection}>
                <h3 style={styles.sectionHeading}>Customer Information</h3>
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  style={{ ...styles.darkInput, width: '100%', boxSizing: 'border-box' }} 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>

              <div style={{ ...styles.checkoutSection, marginTop: '2rem' }}>
                <h3 style={styles.sectionHeading}>Shipping Details</h3>
                <div style={styles.formGrid}>
                  <input type="text" placeholder="First Name" style={styles.darkInput} required />
                  <input type="text" placeholder="Last Name" style={styles.darkInput} required />
                </div>
                <input type="text" placeholder="Address" style={{ ...styles.darkInput, width: '100%', marginTop: '1.5rem', boxSizing: 'border-box' }} required />
                <div style={{ ...styles.formGrid, marginTop: '1.5rem' }}>
                  <input type="text" placeholder="City" style={styles.darkInput} required />
                  <input type="text" placeholder="Postal Code" style={styles.darkInput} required />
                </div>
              </div>

              <button type="submit" style={{ ...styles.submitBtn, width: '100%', marginTop: '2rem' }}>PAY WITH PAYSTACK — ${total}</button>
            </form>
          </div>

          <div style={styles.summary}>
            <h3 style={styles.summaryTitle}>Your Order</h3>
            <div style={styles.cartItems}>
              {cart.map((item, i) => (
                <div key={i} style={styles.cartItem}>
                  <img src={item.image} alt={item.name} style={styles.cartItemImg} />
                  <div style={{ flex: 1 }}>
                    <h4 style={styles.itemName}>{item.name}</h4>
                    <span style={styles.itemCategory}>{item.category}</span>
                    <p style={{ ...styles.itemPrice, marginTop: '0.5rem' }}>${item.price}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div style={{ marginTop: '3rem' }}>
              <div style={styles.summaryRow}>
                <span>Subtotal</span>
                <span>${subtotal}</span>
              </div>
              <div style={styles.summaryRow}>
                <span>Shipping</span>
                <span>${shipping}</span>
              </div>
              <div style={styles.totalRow}>
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export const UserDashboard = ({ currentUser, sidebarOpen, setSidebarOpen }) => {
  const [activeSection, setActiveSection] = useState('overview');
  const orders = getOrders().filter(o => o.email === currentUser?.email);

  return (
    <div style={styles.dashboardLayout}>

      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`} style={styles.sidebar}>
        <div style={{ marginBottom: '2rem', padding: '0 1rem' }}>
          <p style={{ ...styles.smallCap, margin: 0 }}>Welcome back,</p>
          <h3 style={{ fontSize: '1.2rem', margin: '0.5rem 0 0 0', fontWeight: '300' }}>{currentUser?.name}</h3>
        </div>
        
        <button 
          className="sidebar-btn"
          style={{ ...styles.sidebarItem, ...(activeSection === 'overview' ? styles.sidebarItemActive : {}) }}
          onClick={() => { setActiveSection('overview'); setSidebarOpen(false); }}
        >
          <span>⬚</span> Overview
        </button>
        <button 
          className="sidebar-btn"
          style={{ ...styles.sidebarItem, ...(activeSection === 'orders' ? styles.sidebarItemActive : {}) }}
          onClick={() => { setActiveSection('orders'); setSidebarOpen(false); }}
        >
          <span>▤</span> My Orders
        </button>
        <button 
          className="sidebar-btn"
          style={{ ...styles.sidebarItem, ...(activeSection === 'profile' ? styles.sidebarItemActive : {}) }}
          onClick={() => { setActiveSection('profile'); setSidebarOpen(false); }}
        >
          <span>⚙</span> Profile
        </button>
      </div>

      <div style={styles.dashboardContent}>
        <div style={styles.dashboardHeader} className="dashboard-header">
          <h2 style={styles.dashboardTitle}>
            {activeSection === 'overview' && 'Account Overview'}
            {activeSection === 'orders' && 'Order History'}
            {activeSection === 'profile' && 'Profile Settings'}
          </h2>
          <span style={styles.smallCap}>{new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
        </div>

        {activeSection === 'overview' && (
          <>
            <div style={styles.statGrid} className="stat-grid">
              <div style={styles.statCard}>
                <span style={styles.statLabel}>Total Spent</span>
                <span style={styles.statValue}>${orders.reduce((acc, o) => acc + o.total, 0).toLocaleString()}</span>
              </div>
              <div style={styles.statCard}>
                <span style={styles.statLabel}>Active Orders</span>
                <span style={styles.statValue}>{orders.filter(o => o.status === 'Processing').length}</span>
              </div>
              <div style={styles.statCard}>
                <span style={styles.statLabel}>Loyalty Tier</span>
                <span style={styles.statValue}>Platinum</span>
              </div>
            </div>

            <div style={{ ...styles.statCard, marginTop: '2rem' }}>
              <h3 style={{ ...styles.itemName, marginBottom: '1.5rem' }}>Recent Activity</h3>
              {orders.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {orders.slice(0, 3).map(order => (
                    <div key={order.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '8px' }}>
                      <div>
                        <p style={{ margin: 0, fontSize: '0.9rem' }}>Order #{order.id} placed</p>
                        <span style={{ fontSize: '0.7rem', opacity: 0.5 }}>{order.date}</span>
                      </div>
                      <span style={{ ...styles.statusBadge, ...(order.status === 'Processing' ? styles.statusProcessing : styles.statusCompleted) }}>
                        {order.status}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ opacity: 0.5, fontSize: '0.9rem' }}>No recent activity to show.</p>
              )}
            </div>
          </>
        )}

        {activeSection === 'orders' && (
          <>
            <div style={styles.tableWrapper} className="desktop-table">
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Order</th>
                    <th style={styles.th}>Date</th>
                    <th style={styles.th}>Items</th>
                    <th style={styles.th}>Total</th>
                    <th style={styles.th}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order.id}>
                      <td style={styles.td}>
                        <span style={{ fontWeight: 'bold' }}>#{order.id}</span>
                      </td>
                      <td style={styles.td}>{order.date}</td>
                      <td style={styles.td}>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          {order.items.slice(0, 2).map((item, idx) => (
                            <img key={idx} src={item.image} alt={item.name} style={styles.productThumb} title={item.name} />
                          ))}
                          {order.items.length > 2 && <span style={{ fontSize: '0.7rem', opacity: 0.5 }}>+{order.items.length - 2} more</span>}
                        </div>
                      </td>
                      <td style={styles.td}>${order.total}</td>
                      <td style={styles.td}>
                        <span style={{ ...styles.statusBadge, ...(order.status === 'Processing' ? styles.statusProcessing : styles.statusCompleted) }}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile View */}
            <div className="order-cards-container">
              {orders.map(order => (
                <div key={order.id} style={styles.orderCardMobile} className="order-card-mobile">
                  <div style={styles.mobileOrderHeader}>
                    <span style={{ fontWeight: 'bold' }}>#{order.id}</span>
                    <span style={{ ...styles.statusBadge, ...(order.status === 'Processing' ? styles.statusProcessing : styles.statusCompleted) }}>
                      {order.status}
                    </span>
                  </div>
                  <div style={styles.mobileOrderGrid}>
                    <div>
                      <span style={styles.mobileOrderLabel}>Date</span>
                      <span style={styles.mobileOrderValue}>{order.date}</span>
                    </div>
                    <div>
                      <span style={styles.mobileOrderLabel}>Total</span>
                      <span style={styles.mobileOrderValue}>${order.total}</span>
                    </div>
                  </div>
                  <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
                    {order.items.map((item, idx) => (
                      <img key={idx} src={item.image} alt={item.name} style={{ ...styles.productThumb, width: '40px', height: '40px' }} />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {orders.length === 0 && (
              <div style={styles.emptyState}>
                <p style={styles.emptyStateText}>You haven't placed any orders yet.</p>
                <button style={styles.outlineBtn} onClick={() => window.location.search = '?page=shop'}>Browse Collection</button>
              </div>
            )}
          </>
        )}

        {activeSection === 'profile' && (
          <div style={{ maxWidth: '600px' }}>
            <div style={styles.statCard}>
              <h3 style={{ ...styles.itemName, marginBottom: '2rem' }}>Personal Information</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <label style={styles.statLabel}>Full Name</label>
                  <input type="text" style={{ ...styles.darkInput, width: '100%', boxSizing: 'border-box' }} defaultValue={currentUser?.name} />
                </div>
                <div>
                  <label style={styles.statLabel}>Email Address</label>
                  <input type="email" style={{ ...styles.darkInput, width: '100%', boxSizing: 'border-box' }} defaultValue={currentUser?.email} disabled />
                </div>
                <div>
                  <label style={styles.statLabel}>Default Shipping Address</label>
                  <textarea style={{ ...styles.darkInput, width: '100%', height: '100px', boxSizing: 'border-box' }} placeholder="No address saved" />
                </div>
                <button style={{ ...styles.submitBtn, marginTop: '1rem' }}>Update Profile</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const AdminDashboard = ({ sidebarOpen, setSidebarOpen }) => {
  const [activeSection, setActiveSection] = useState('products');
  const [products, setProductsList] = useState(getProducts());
  const [users, setUsersList] = useState(getUsers());
  const [allOrders, setOrdersList] = useState(getOrders());

  const handleDeleteProduct = (id) => {
    const updated = products.filter(p => p.id !== id);
    setProductsList(updated);
    setProducts(updated);
  };

  const handleDeleteUser = (email) => {
    const updated = users.filter(u => u.email !== email);
    setUsersList(updated);
    setUsers(updated);
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    const updated = allOrders.map(o => o.id === orderId ? { ...o, status: newStatus } : o);
    setOrdersList(updated);
    localStorage.setItem('orders', JSON.stringify(updated));
  };

  const stats = {
    revenue: allOrders.reduce((acc, o) => acc + o.total, 0),
    totalOrders: allOrders.length,
    activeUsers: users.length,
    productCount: products.length
  };

  return (
    <div style={styles.dashboardLayout}>
      <div className={`sidebar ${sidebarOpen ? 'open' : ''}`} style={styles.sidebar}>
        <div style={{ marginBottom: '2rem', padding: '0 1rem' }}>
          <p style={{ ...styles.smallCap, margin: 0 }}>Administrator</p>
          <h3 style={{ fontSize: '1.2rem', margin: '0.5rem 0 0 0', fontWeight: '300' }}>Control Panel</h3>
        </div>

        <button 
          className="sidebar-btn"
          style={{ ...styles.sidebarItem, ...(activeSection === 'products' ? styles.sidebarItemActive : {}) }}
          onClick={() => { setActiveSection('products'); setSidebarOpen(false); }}
        >
          <span>📦</span> Inventory
        </button>
        <button 
          className="sidebar-btn"
          style={{ ...styles.sidebarItem, ...(activeSection === 'users' ? styles.sidebarItemActive : {}) }}
          onClick={() => { setActiveSection('users'); setSidebarOpen(false); }}
        >
          <span>👤</span> Customers
        </button>
        <button 
          className="sidebar-btn"
          style={{ ...styles.sidebarItem, ...(activeSection === 'orders' ? styles.sidebarItemActive : {}) }}
          onClick={() => { setActiveSection('orders'); setSidebarOpen(false); }}
        >
          <span>📋</span> All Orders
        </button>
      </div>

      <div style={styles.dashboardContent}>
        <div style={styles.dashboardHeader} className="dashboard-header">
          <h2 style={styles.dashboardTitle}>
            {activeSection === 'products' && 'Inventory Management'}
            {activeSection === 'users' && 'Customer Directory'}
            {activeSection === 'orders' && 'Order Management'}
          </h2>
          <div style={{ display: 'flex', gap: '1rem' }}>
            {activeSection === 'products' && <button style={styles.primaryBtn}>Create New Object</button>}
          </div>
        </div>

        {/* Global Mini Stats */}
        <div style={{ ...styles.statGrid, gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: '3rem' }} className="admin-mini-stats">
          <div style={{ ...styles.statCard, padding: '1.5rem' }}>
            <span style={styles.statLabel}>Revenue</span>
            <span style={{ ...styles.statValue, fontSize: '1.2rem' }}>${stats.revenue.toLocaleString()}</span>
          </div>
          <div style={{ ...styles.statCard, padding: '1.5rem' }}>
            <span style={styles.statLabel}>Orders</span>
            <span style={{ ...styles.statValue, fontSize: '1.2rem' }}>{stats.totalOrders}</span>
          </div>
          <div style={{ ...styles.statCard, padding: '1.5rem' }}>
            <span style={styles.statLabel}>Clients</span>
            <span style={{ ...styles.statValue, fontSize: '1.2rem' }}>{stats.activeUsers}</span>
          </div>
          <div style={{ ...styles.statCard, padding: '1.5rem' }}>
            <span style={styles.statLabel}>Stock</span>
            <span style={{ ...styles.statValue, fontSize: '1.2rem' }}>{stats.productCount}</span>
          </div>
        </div>

        {activeSection === 'products' && (
          <>
            <div style={styles.tableWrapper} className="desktop-table">
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Reference</th>
                    <th style={styles.th}>Product</th>
                    <th style={styles.th}>Category</th>
                    <th style={styles.th}>Price</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p.id}>
                      <td style={styles.td}>
                        <span style={{ fontSize: '0.7rem', opacity: 0.5 }}>SKU-{p.id}</span>
                      </td>
                      <td style={styles.td}>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <img src={p.image} alt={p.name} style={styles.productThumb} />
                          <span style={{ fontWeight: '500' }}>{p.name}</span>
                        </div>
                      </td>
                      <td style={styles.td}>{p.category}</td>
                      <td style={styles.td}>${p.price}</td>
                      <td style={styles.td}>
                        <span style={{ ...styles.statusBadge, ...styles.statusCompleted }}>In Stock</span>
                      </td>
                      <td style={styles.td}>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                          <button style={{ backgroundColor: 'transparent', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '0.7rem' }}>Edit</button>
                          <button style={{ backgroundColor: 'transparent', border: 'none', color: '#ff4444', cursor: 'pointer', fontSize: '0.7rem' }} onClick={() => handleDeleteProduct(p.id)}>Remove</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile View for Products */}
            <div className="order-cards-container">
              {products.map(p => (
                <div key={p.id} style={styles.orderCardMobile} className="order-card-mobile">
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                    <img src={p.image} alt={p.name} style={{ ...styles.productThumb, width: '50px', height: '50px' }} />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ ...styles.itemName, fontSize: '0.9rem', textAlign: 'left' }}>{p.name}</h4>
                      <span style={styles.itemCategory}>{p.category}</span>
                    </div>
                    <span style={{ fontWeight: 'bold' }}>${p.price}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.7rem', opacity: 0.5 }}>SKU-{p.id}</span>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <button style={{ backgroundColor: 'transparent', border: 'none', color: '#fff', fontSize: '0.7rem' }}>Edit</button>
                      <button style={{ backgroundColor: 'transparent', border: 'none', color: '#ff4444', fontSize: '0.7rem' }} onClick={() => handleDeleteProduct(p.id)}>Delete</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeSection === 'users' && (
          <>
            <div style={styles.tableWrapper} className="desktop-table">
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Customer</th>
                    <th style={styles.th}>Email Address</th>
                    <th style={styles.th}>Access Level</th>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, i) => (
                    <tr key={i}>
                      <td style={styles.td}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>
                            {u.name[0]}
                          </div>
                          <span style={{ fontWeight: '500' }}>{u.name}</span>
                        </div>
                      </td>
                      <td style={styles.td}>{u.email}</td>
                      <td style={styles.td}>
                        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05rem' }}>{u.role}</span>
                      </td>
                      <td style={styles.td}>
                        <span style={{ ...styles.statusBadge, ...styles.statusCompleted }}>Active</span>
                      </td>
                      <td style={styles.td}>
                        <button 
                          style={{ backgroundColor: 'transparent', border: 'none', color: '#ff4444', cursor: 'pointer', fontSize: '0.7rem' }} 
                          onClick={() => handleDeleteUser(u.email)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile View for Customers */}
            <div className="order-cards-container">
              {users.map((u, i) => (
                <div key={i} style={styles.orderCardMobile} className="order-card-mobile">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {u.name[0]}
                    </div>
                    <div>
                      <h4 style={{ ...styles.itemName, fontSize: '0.9rem', textAlign: 'left', margin: 0 }}>{u.name}</h4>
                      <span style={{ ...styles.itemCategory, margin: 0 }}>{u.role}</span>
                    </div>
                  </div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.6 }}>{u.email}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeSection === 'orders' && (
          <>
            <div style={styles.tableWrapper} className="desktop-table">
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Ref ID</th>
                    <th style={styles.th}>Customer</th>
                    <th style={styles.th}>Items</th>
                    <th style={styles.th}>Amount</th>
                    <th style={styles.th}>Date</th>
                    <th style={styles.th}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {allOrders.map(order => (
                    <tr key={order.id}>
                      <td style={styles.td}>
                        <span style={{ fontWeight: 'bold' }}>#{order.id}</span>
                      </td>
                      <td style={styles.td}>{order.email}</td>
                      <td style={styles.td}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                          {order.items.slice(0, 3).map((item, idx) => (
                            <img key={idx} src={item.image} alt={item.name} style={{ ...styles.productThumb, width: '30px', height: '30px', marginRight: 0 }} title={item.name} />
                          ))}
                          {order.items.length > 3 && <span style={{ fontSize: '0.6rem', opacity: 0.5 }}>+{order.items.length - 3}</span>}
                        </div>
                      </td>
                      <td style={styles.td}>${order.total}</td>
                      <td style={styles.td}>{order.date}</td>
                      <td style={styles.td}>
                        <span style={{ ...styles.statusBadge, ...(order.status === 'Processing' ? styles.statusProcessing : styles.statusCompleted) }}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile View for Orders */}
            <div className="order-cards-container">
              {allOrders.map(order => (
                <div key={order.id} style={styles.orderCardMobile} className="order-card-mobile">
                  <div style={styles.mobileOrderHeader}>
                    <span style={{ fontWeight: 'bold' }}>#{order.id}</span>
                    <span style={{ ...styles.statusBadge, ...(order.status === 'Processing' ? styles.statusProcessing : styles.statusCompleted) }}>
                      {order.status}
                    </span>
                  </div>
                  <div style={{ ...styles.mobileOrderGrid, gridTemplateColumns: '1.5fr 1fr' }}>
                    <div>
                      <span style={styles.mobileOrderLabel}>Customer</span>
                      <span style={{ ...styles.mobileOrderValue, fontSize: '0.75rem' }}>{order.email}</span>
                    </div>
                    <div>
                      <span style={styles.mobileOrderLabel}>Total</span>
                      <span style={styles.mobileOrderValue}>${order.total}</span>
                    </div>
                  </div>
                  <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
                    {order.items.map((item, idx) => (
                      <img key={idx} src={item.image} alt={item.name} style={{ ...styles.productThumb, width: '35px', height: '35px' }} title={item.name} />
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {allOrders.length === 0 && (
              <div style={styles.emptyState}>
                <p style={styles.emptyStateText}>No orders have been recorded yet.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
