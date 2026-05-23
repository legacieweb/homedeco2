import React, { useState, useEffect } from 'react'
import { initStorage, getProducts, getCart, setCart as saveCart, getCurrentUser, logout } from './utils'
import { styles } from './styles'
import { 
  Home, Shop, Gallery, Contact, ProductDetails, 
  Login, Signup, Checkout, UserDashboard, AdminDashboard 
} from './Components'


const App = () => {
  const [page, setPage] = useState('home')
  const [params, setParams] = useState({})
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [products, setProducts] = useState([])
  const [cart, setCart] = useState([])
  const [currentUser, setCurrentUser] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = (message) => {
    setToast(message)
    setTimeout(() => setToast(null), 3000)
  }

  useEffect(() => {
    initStorage()
    setProducts(getProducts())
    setCart(getCart())
    setCurrentUser(getCurrentUser())

    const handleScroll = () => setScrolled(window.scrollY > 50)
    const handlePopState = () => {
      const urlParams = new URLSearchParams(window.location.search)
      const newPage = urlParams.get('page') || 'home'
      setPage(newPage)
      
      const newParams = {}
      urlParams.forEach((value, key) => {
        if (key !== 'page') newParams[key] = value
      })
      setParams(newParams)
      window.scrollTo(0, 0)
    }
    
    handlePopState()
    window.addEventListener('scroll', handleScroll)
    window.addEventListener('popstate', handlePopState)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])

  const navigate = (newPage, newParams = {}) => {
    const url = new URL(window.location)
    url.search = ''
    url.searchParams.set('page', newPage)
    Object.keys(newParams).forEach(key => url.searchParams.set(key, newParams[key]))
    window.history.pushState({}, '', url)
    setPage(newPage)
    setParams(newParams)
    setMobileMenuOpen(false)
    window.scrollTo(0, 0)
  }

  const addToCart = (product) => {
    const newCart = [...cart, product]
    setCart(newCart)
    saveCart(newCart)
    showToast(`${product.name} added to cart!`)
  }

  const handleLogout = () => {
    logout()
    setCurrentUser(null)
    showToast('Logged out successfully')
    navigate('home')
  }

  return (
    <div style={styles.appRoot}>
      {toast && <div style={styles.toast}>{toast}</div>}
      <nav className="navbar" style={{ ...styles.navbar, ...(scrolled ? styles.navbarScrolled : {}) }}>
        <h1 style={styles.brand} onClick={() => navigate('home')}>HOMEDECO</h1>
        
        <button className="hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? '✕' : '☰'}
        </button>

        <div className={`nav-links ${mobileMenuOpen ? 'mobile-active' : ''} ${(page === 'dashboard' || page === 'admin') ? 'dashboard-nav-mobile' : ''}`} style={styles.navLinks}>
          <button style={page === 'home' ? styles.activeBtn : styles.navBtn} onClick={() => navigate('home')}>CONCEPT</button>
          <button style={page === 'gallery' ? styles.activeBtn : styles.navBtn} onClick={() => navigate('gallery')}>WORK</button>
          <button style={page === 'shop' ? styles.activeBtn : styles.navBtn} onClick={() => navigate('shop')}>SHOP</button>
          <button style={page === 'contact' ? styles.activeBtn : styles.navBtn} onClick={() => navigate('contact')}>INQUIRY</button>
          {currentUser ? (
            <>
              <button 
                style={page === (currentUser.role === 'admin' ? 'admin' : 'dashboard') ? styles.activeBtn : styles.navBtn} 
                onClick={() => navigate(currentUser.role === 'admin' ? 'admin' : 'dashboard')}
              >
                {currentUser.role === 'admin' ? 'ADMIN' : 'DASHBOARD'}
              </button>
              <button style={styles.navBtn} onClick={handleLogout}>LOGOUT</button>
            </>
          ) : (
            <button style={page === 'login' ? styles.activeBtn : styles.navBtn} onClick={() => navigate('login')}>LOGIN</button>
          )}
          <button style={styles.cartTrigger} onClick={() => navigate('checkout')}>
            BAG ({cart.length})
          </button>
        </div>
      </nav>

      <main>
        {page === 'home' && <Home navigate={navigate} products={products} />}
        {page === 'shop' && <Shop products={products} addToCart={addToCart} navigate={navigate} />}
        {page === 'gallery' && <Gallery />}
        {page === 'contact' && <Contact showToast={showToast} />}
        {page === 'product' && <ProductDetails params={params} products={products} addToCart={addToCart} navigate={navigate} />}
        {page === 'login' && <Login navigate={navigate} setCurrentUser={setCurrentUser} showToast={showToast} />}
        {page === 'signup' && <Signup navigate={navigate} setCurrentUser={setCurrentUser} showToast={showToast} />}
        {page === 'checkout' && <Checkout cart={cart} navigate={navigate} showToast={showToast} setCart={setCart} />}
        {page === 'dashboard' && <UserDashboard currentUser={currentUser} sidebarOpen={mobileMenuOpen} setSidebarOpen={setMobileMenuOpen} />}
        {page === 'admin' && <AdminDashboard sidebarOpen={mobileMenuOpen} setSidebarOpen={setMobileMenuOpen} />}
      </main>

      <footer style={styles.footer}>
        <div className="footer-grid" style={styles.footerGrid}>
          <div style={styles.footerCol}>
            <h2 style={styles.footerBrand}>HOMEDECO</h2>
            <p style={styles.footerAbout}>
              Crafting serene spaces and timeless objects for the modern sanctuary. Our philosophy blends minimalism with functional luxury.
            </p>
          </div>
          
          <div style={styles.footerCol}>
            <h3 style={styles.footerHeading}>Explore</h3>
            <button style={styles.footerLink} onClick={() => navigate('home')}>Concept</button>
            <button style={styles.footerLink} onClick={() => navigate('gallery')}>Work</button>
            <button style={styles.footerLink} onClick={() => navigate('shop')}>Shop</button>
            <button style={styles.footerLink} onClick={() => navigate('contact')}>Inquiry</button>
          </div>

          <div style={styles.footerCol}>
            <h3 style={styles.footerHeading}>Support</h3>
            <button style={styles.footerLink}>Shipping</button>
            <button style={styles.footerLink}>Returns</button>
            <button style={styles.footerLink}>Care Guide</button>
            <button style={styles.footerLink}>FAQ</button>
          </div>

          <div style={styles.footerCol}>
            <h3 style={styles.footerHeading}>Newsletter</h3>
            <p style={styles.newsletterDesc}>Join our circle for design insights and early access to new collections.</p>
            <form style={styles.newsletterForm} onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Email Address" style={styles.newsletterInput} />
              <button style={styles.newsletterBtn}>JOIN</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom" style={styles.footerBottom}>
          <p>© 2026 HOMEDECO STUDIO. ALL RIGHTS RESERVED.</p>
          <div style={styles.socialIcons}>
            <span style={styles.socialLink}>INSTAGRAM</span>
            <span style={styles.socialLink}>PINTEREST</span>
            <span style={styles.socialLink}>BEHANCE</span>
          </div>
        </div>
      </footer>
    </div>
  )
}


export default App
