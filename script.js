/**
 * ============================================================================
 * SHOPEASE – MINI E-COMMERCE WEB APPLICATION
 * InternCircle Web Development Internship Project
 * Author: Kowsalya B
 *
 * Features:
 * 1. Dynamic product rendering from JavaScript objects & arrays.
 * 2. Category filtering & live substring search.
 * 3. Sorting by featured, price (asc/desc), and customer ratings.
 * 4. Add to Cart with real-time badge count updates.
 * 5. Slide-over Cart Drawer with quantity increments, decrements, and removal.
 * 6. Mathematical subtotal & grand total calculation.
 * 7. LocalStorage synchronization using JSON.stringify & JSON.parse.
 * 8. Order Checkout Review modal with shipping validation.
 * 9. Order success confirmation receipt screen.
 * 10. Toast notifications for immediate user feedback.
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // Storage Keys
  const CART_STORAGE_KEY = 'shopease_cart_items_v1';

  // State Management
  let cart = [];
  let currentCategory = 'all';
  let searchQuery = '';
  let currentSort = 'featured';

  // --------------------------------------------------------------------------
  // 1. PRODUCTS DATASET (Realistic items with rich metadata & custom SVG art)
  // --------------------------------------------------------------------------
  const products = [
    {
      id: 'prod_1',
      name: 'NovaPro Wireless ANC Headphones',
      category: 'Audio',
      price: 4999,
      strikePrice: 7999,
      rating: 4.8,
      reviews: 248,
      badge: 'Best Seller',
      badgeType: 'bestseller',
      description: 'Hybrid Active Noise Cancellation with 40-hour battery life and ultra-low latency spatial audio.',
      svgArt: `
        <svg viewBox="0 0 100 100" class="product-svg-art">
          <path d="M20 50 A30 30 0 0 1 80 50" fill="none" stroke="#9333ea" stroke-width="6" stroke-linecap="round"/>
          <rect x="14" y="46" width="14" height="28" rx="7" fill="#0d1527"/>
          <rect x="72" y="46" width="14" height="28" rx="7" fill="#0d1527"/>
          <rect x="18" y="52" width="6" height="16" rx="3" fill="#a855f7"/>
          <rect x="76" y="52" width="6" height="16" rx="3" fill="#a855f7"/>
        </svg>
      `
    },
    {
      id: 'prod_2',
      name: 'AeroWatch Ultra Smartwatch',
      category: 'Wearables',
      price: 3499,
      strikePrice: 5999,
      rating: 4.9,
      reviews: 312,
      badge: 'Trending',
      badgeType: 'trending',
      description: 'Retina AMOLED always-on display, multi-sport tracking, heart-rate analytics, and IP68 waterproof design.',
      svgArt: `
        <svg viewBox="0 0 100 100" class="product-svg-art">
          <rect x="36" y="10" width="28" height="80" rx="6" fill="#1e293b"/>
          <rect x="28" y="26" width="44" height="48" rx="12" fill="#0d1527" stroke="#7e22ce" stroke-width="2.5"/>
          <circle cx="50" cy="50" r="14" fill="#121c33"/>
          <line x1="50" y1="50" x2="50" y2="42" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="50" y1="50" x2="58" y2="50" stroke="#a855f7" stroke-width="2" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: 'prod_3',
      name: 'Apex Mechanical Gaming Keyboard',
      category: 'Computing',
      price: 2899,
      strikePrice: 4299,
      rating: 4.7,
      reviews: 184,
      badge: 'Top Rated',
      badgeType: 'new',
      description: 'Hot-swappable linear switches, RGB per-key backlighting, PBT double-shot keycaps, and aircraft aluminum frame.',
      svgArt: `
        <svg viewBox="0 0 100 100" class="product-svg-art">
          <rect x="10" y="32" width="80" height="38" rx="6" fill="#0d1527" stroke="#9333ea" stroke-width="2"/>
          <rect x="16" y="38" width="10" height="8" rx="2" fill="#a855f7"/>
          <rect x="30" y="38" width="10" height="8" rx="2" fill="#e2e8f0"/>
          <rect x="44" y="38" width="10" height="8" rx="2" fill="#e2e8f0"/>
          <rect x="58" y="38" width="10" height="8" rx="2" fill="#e2e8f0"/>
          <rect x="72" y="38" width="10" height="8" rx="2" fill="#a855f7"/>
          <rect x="26" y="52" width="48" height="8" rx="2" fill="#ec4899"/>
        </svg>
      `
    },
    {
      id: 'prod_4',
      name: 'TurboCharge 65W GaN Fast Charger',
      category: 'Accessories',
      price: 1499,
      strikePrice: 2499,
      rating: 4.8,
      reviews: 95,
      badge: 'Sale 40%',
      badgeType: 'sale',
      description: 'Triple-port Power Delivery (2x USB-C, 1x USB-A) fast charger compatible with laptops, phones, and tablets.',
      svgArt: `
        <svg viewBox="0 0 100 100" class="product-svg-art">
          <rect x="25" y="24" width="50" height="52" rx="10" fill="#0d1527" stroke="#38bdf8" stroke-width="2"/>
          <rect x="36" y="34" width="12" height="6" rx="2" fill="#94a3b8"/>
          <rect x="52" y="34" width="12" height="6" rx="2" fill="#94a3b8"/>
          <rect x="40" y="48" width="20" height="10" rx="3" fill="#38bdf8"/>
          <polygon points="50 64 45 74 51 74 49 82 56 71 50 71" fill="#fbbf24"/>
        </svg>
      `
    },
    {
      id: 'prod_5',
      name: 'SonicWave True Wireless Earbuds',
      category: 'Audio',
      price: 1999,
      strikePrice: 3499,
      rating: 4.6,
      reviews: 142,
      badge: 'Trending',
      badgeType: 'trending',
      description: 'Deep bass drivers, dual beamforming microphones for crystal-clear calls, and compact fast-charging case.',
      svgArt: `
        <svg viewBox="0 0 100 100" class="product-svg-art">
          <rect x="22" y="30" width="56" height="42" rx="18" fill="#0d1527" stroke="#7e22ce" stroke-width="2"/>
          <circle cx="38" cy="50" r="7" fill="#a855f7"/>
          <circle cx="62" cy="50" r="7" fill="#a855f7"/>
          <line x1="38" y1="50" x2="38" y2="62" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/>
          <line x1="62" y1="50" x2="62" y2="62" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: 'prod_6',
      name: 'PulseTrack GPS Fitness Band',
      category: 'Wearables',
      price: 1899,
      strikePrice: 2999,
      rating: 4.5,
      reviews: 87,
      badge: 'New Arrival',
      badgeType: 'new',
      description: 'Continuous SpO2 blood oxygen monitor, sleep cycle tracker, step counter, and 14-day extended battery endurance.',
      svgArt: `
        <svg viewBox="0 0 100 100" class="product-svg-art">
          <rect x="40" y="10" width="20" height="80" rx="4" fill="#334155"/>
          <rect x="34" y="28" width="32" height="44" rx="8" fill="#0d1527" stroke="#10b981" stroke-width="2"/>
          <polyline points="40 50 46 44 50 56 54 48 60 52" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round"/>
        </svg>
      `
    },
    {
      id: 'prod_7',
      name: 'UltraGlide Wireless Ergonomic Mouse',
      category: 'Computing',
      price: 1299,
      strikePrice: 1999,
      rating: 4.7,
      reviews: 119,
      badge: 'Best Seller',
      badgeType: 'bestseller',
      description: 'Thumb rest contouring, silent tactile click switches, multi-device Bluetooth pairing, and rechargeable battery.',
      svgArt: `
        <svg viewBox="0 0 100 100" class="product-svg-art">
          <path d="M35 24 C45 16, 55 16, 65 24 C74 34, 74 65, 62 76 C52 84, 42 82, 36 74 C30 65, 26 40, 35 24 Z" fill="#0d1527" stroke="#9333ea" stroke-width="2"/>
          <rect x="47" y="28" width="6" height="14" rx="3" fill="#a855f7"/>
        </svg>
      `
    },
    {
      id: 'prod_8',
      name: 'TitanBraid 100W Magnetic USB-C Cable',
      category: 'Accessories',
      price: 699,
      strikePrice: 1299,
      rating: 4.9,
      reviews: 203,
      badge: 'Sale 45%',
      badgeType: 'sale',
      description: 'Military-grade braided nylon cable with 540-degree rotating magnetic tip and 480Mbps ultra-fast data transfer.',
      svgArt: `
        <svg viewBox="0 0 100 100" class="product-svg-art">
          <path d="M25 50 Q50 20 75 50 T50 75" fill="none" stroke="#ec4899" stroke-width="6" stroke-linecap="round"/>
          <rect x="16" y="44" width="14" height="12" rx="3" fill="#0d1527"/>
          <rect x="70" y="44" width="14" height="12" rx="3" fill="#0d1527"/>
        </svg>
      `
    }
  ];

  // DOM Elements
  const productsGrid = document.getElementById('products-grid');
  const emptyResultsState = document.getElementById('empty-results-state');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');
  const categoryTabs = document.querySelectorAll('.category-tab');
  const searchInput = document.getElementById('product-search-input');
  const clearSearchBtn = document.getElementById('clear-catalog-search');
  const sortSelect = document.getElementById('sort-select');

  // Header & Navigation Elements
  const headerCartCount = document.getElementById('header-cart-count');
  const heroCartCount = document.getElementById('hero-cart-count');
  const openCartBtn = document.getElementById('open-cart-btn');
  const heroViewCartBtn = document.getElementById('hero-view-cart-btn');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  // Cart Drawer Elements
  const cartOverlay = document.getElementById('cart-overlay');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const cartItemsList = document.getElementById('cart-items-list');
  const emptyCartState = document.getElementById('empty-cart-state');
  const cartDrawerFooter = document.getElementById('cart-drawer-footer');
  const drawerItemCount = document.getElementById('drawer-item-count');
  const cartSubtotal = document.getElementById('cart-subtotal');
  const cartTotal = document.getElementById('cart-total');
  const clearCartBtn = document.getElementById('clear-cart-btn');
  const emptyShopNowBtn = document.getElementById('empty-shop-now-btn');
  const proceedCheckoutBtn = document.getElementById('proceed-checkout-btn');

  // Checkout Modal Elements
  const checkoutModal = document.getElementById('checkout-modal');
  const closeCheckoutModal = document.getElementById('close-checkout-modal');
  const checkoutForm = document.getElementById('checkout-form');
  const checkoutViewForm = document.getElementById('checkout-view-form');
  const checkoutViewSuccess = document.getElementById('checkout-view-success');
  const modalItemCount = document.getElementById('modal-item-count');
  const modalItemsPreview = document.getElementById('modal-items-preview');
  const modalTotalAmount = document.getElementById('modal-total-amount');
  const successCustomerName = document.getElementById('success-customer-name');
  const receiptOrderId = document.getElementById('receipt-order-id');
  const receiptAmountPaid = document.getElementById('receipt-amount-paid');
  const successContinueBtn = document.getElementById('success-continue-btn');

  // Toast Container
  const toastContainer = document.getElementById('toast-container');

  /* --------------------------------------------------------------------------
     2. LOCALSTORAGE CART PERSISTENCE (JSON.stringify & JSON.parse)
     -------------------------------------------------------------------------- */
  const loadCartFromStorage = () => {
    try {
      const stored = localStorage.getItem(CART_STORAGE_KEY);
      if (stored) {
        cart = JSON.parse(stored);
      } else {
        // Pre-seed 1 item so users see a populated state immediately
        cart = [
          {
            id: 'prod_1',
            quantity: 1
          }
        ];
        saveCartToStorage();
      }
    } catch (err) {
      console.warn('LocalStorage parse error:', err);
      cart = [];
    }
    updateCartUI();
  };

  const saveCartToStorage = () => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (err) {
      console.warn('LocalStorage save error:', err);
    }
  };

  /* --------------------------------------------------------------------------
     3. RENDER PRODUCTS CATALOG WITH FILTERS & SORTING
     -------------------------------------------------------------------------- */
  const renderCatalog = () => {
    // 1. Filter by category
    let filtered = products.filter(item => {
      if (currentCategory === 'all') return true;
      return item.category.toLowerCase() === currentCategory.toLowerCase();
    });

    // 2. Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(item => 
        item.name.toLowerCase().includes(q) || 
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    }

    // 3. Sort items
    if (currentSort === 'price-low') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-high') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    // Render results or empty state
    productsGrid.innerHTML = '';
    if (filtered.length === 0) {
      emptyResultsState.style.display = 'block';
      productsGrid.style.display = 'none';
    } else {
      emptyResultsState.style.display = 'none';
      productsGrid.style.display = 'grid';

      filtered.forEach(product => {
        const card = document.createElement('article');
        card.className = 'product-card';
        card.dataset.id = product.id;

        card.innerHTML = `
          <span class="product-badge-tag badge-${product.badgeType}">${product.badge}</span>
          <div class="product-image-container">
            ${product.svgArt}
          </div>
          <div class="product-info-wrap">
            <span class="product-category-label">${product.category}</span>
            <h3 class="product-title">${product.name}</h3>
            <div class="rating-row">
              <span class="stars-icon">★★★★★</span>
              <span class="rating-score">${product.rating}</span>
              <span class="rating-count">(${product.reviews})</span>
            </div>
            <p class="product-description-text">${product.description}</p>
            <div class="product-action-footer">
              <div class="product-price-box">
                <span class="current-price">₹${product.price.toLocaleString('en-IN')}</span>
                <span class="original-strike-price">₹${product.strikePrice.toLocaleString('en-IN')}</span>
              </div>
              <button type="button" class="add-cart-btn" data-id="${product.id}" aria-label="Add ${product.name} to cart">
                <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                  <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z"/>
                </svg>
                <span>Add</span>
              </button>
            </div>
          </div>
        `;

        productsGrid.appendChild(card);
      });
    }

    updateCategoryCounts();
  };

  /**
   * Update category tab badge count numbers
   */
  const updateCategoryCounts = () => {
    const counts = {
      all: products.length,
      Audio: products.filter(p => p.category === 'Audio').length,
      Wearables: products.filter(p => p.category === 'Wearables').length,
      Accessories: products.filter(p => p.category === 'Accessories').length,
      Computing: products.filter(p => p.category === 'Computing').length
    };

    const countAll = document.getElementById('cat-count-all');
    const countAudio = document.getElementById('cat-count-audio');
    const countWearables = document.getElementById('cat-count-wearables');
    const countAccessories = document.getElementById('cat-count-accessories');
    const countComputing = document.getElementById('cat-count-computing');

    if (countAll) countAll.textContent = counts.all;
    if (countAudio) countAudio.textContent = counts.Audio;
    if (countWearables) countWearables.textContent = counts.Wearables;
    if (countAccessories) countAccessories.textContent = counts.Accessories;
    if (countComputing) countComputing.textContent = counts.Computing;
  };

  /* --------------------------------------------------------------------------
     4. CART ACTIONS & MATHEMATICAL CALCULATIONS
     -------------------------------------------------------------------------- */
  /**
   * Add Item to Cart
   */
  const addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = cart.findIndex(item => item.id === productId);
    if (existingIndex > -1) {
      cart[existingIndex].quantity += 1;
    } else {
      cart.push({
        id: productId,
        quantity: 1
      });
    }

    saveCartToStorage();
    updateCartUI();
    showToast(`Added "${product.name}" to bag!`, 'success');
  };

  /**
   * Increase item quantity
   */
  const increaseQuantity = (productId) => {
    const item = cart.find(i => i.id === productId);
    if (item) {
      item.quantity += 1;
      saveCartToStorage();
      updateCartUI();
    }
  };

  /**
   * Decrease item quantity
   */
  const decreaseQuantity = (productId) => {
    const index = cart.findIndex(i => i.id === productId);
    if (index > -1) {
      if (cart[index].quantity > 1) {
        cart[index].quantity -= 1;
      } else {
        // Remove item if count reaches zero
        const removedItem = products.find(p => p.id === productId);
        cart.splice(index, 1);
        showToast(`Removed "${removedItem ? removedItem.name : 'Item'}" from bag`, 'remove');
      }
      saveCartToStorage();
      updateCartUI();
    }
  };

  /**
   * Remove item directly
   */
  const removeFromCart = (productId) => {
    const removedItem = products.find(p => p.id === productId);
    cart = cart.filter(i => i.id !== productId);
    saveCartToStorage();
    updateCartUI();
    showToast(`Removed "${removedItem ? removedItem.name : 'Item'}" from bag`, 'remove');
  };

  /**
   * Clear all items in cart
   */
  const clearCart = () => {
    if (cart.length === 0) return;
    cart = [];
    saveCartToStorage();
    updateCartUI();
    showToast('Your shopping bag has been cleared', 'remove');
  };

  /**
   * Update Cart UI, Badges, and Totals
   */
  const updateCartUI = () => {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Update Header and Hero Badges
    if (headerCartCount) headerCartCount.textContent = totalCount;
    if (heroCartCount) heroCartCount.textContent = totalCount;
    if (drawerItemCount) drawerItemCount.textContent = `${totalCount} item${totalCount === 1 ? '' : 's'}`;

    // Render Drawer List
    cartItemsList.innerHTML = '';
    let subtotal = 0;

    if (cart.length === 0) {
      emptyCartState.classList.add('visible');
      cartItemsList.style.display = 'none';
      cartDrawerFooter.style.display = 'none';
    } else {
      emptyCartState.classList.remove('visible');
      cartItemsList.style.display = 'flex';
      cartDrawerFooter.style.display = 'block';

      cart.forEach(cartItem => {
        const product = products.find(p => p.id === cartItem.id);
        if (!product) return;

        const lineTotal = product.price * cartItem.quantity;
        subtotal += lineTotal;

        const li = document.createElement('li');
        li.className = 'cart-item-row';
        li.innerHTML = `
          <div class="cart-thumb">
            ${product.svgArt}
          </div>
          <div class="cart-item-details">
            <h4 class="cart-item-title">${product.name}</h4>
            <div class="cart-item-unit-price">₹${product.price.toLocaleString('en-IN')} each</div>
            <div class="qty-controls-row">
              <button type="button" class="qty-btn btn-decrease" data-id="${product.id}" aria-label="Decrease quantity">&minus;</button>
              <span class="qty-display-value">${cartItem.quantity}</span>
              <button type="button" class="qty-btn btn-increase" data-id="${product.id}" aria-label="Increase quantity">&plus;</button>
            </div>
          </div>
          <div class="cart-item-right">
            <span class="cart-line-total">₹${lineTotal.toLocaleString('en-IN')}</span>
            <button type="button" class="remove-cart-item-btn" data-id="${product.id}" aria-label="Remove item">
              <svg viewBox="0 0 20 20" fill="currentColor" width="16" height="16">
                <path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"/>
              </svg>
            </button>
          </div>
        `;

        cartItemsList.appendChild(li);
      });
    }

    // Update Totals
    if (cartSubtotal) cartSubtotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    if (cartTotal) cartTotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
  };

  /* --------------------------------------------------------------------------
     5. CART DRAWER & CHECKOUT MODAL TOGGLES
     -------------------------------------------------------------------------- */
  const openCartDrawer = () => {
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeCartDrawer = () => {
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (openCartBtn) openCartBtn.addEventListener('click', openCartDrawer);
  if (heroViewCartBtn) heroViewCartBtn.addEventListener('click', openCartDrawer);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartDrawer);
  if (emptyShopNowBtn) {
    emptyShopNowBtn.addEventListener('click', () => {
      closeCartDrawer();
      window.location.hash = '#catalog';
    });
  }

  // Close drawer when clicking outside
  if (cartOverlay) {
    cartOverlay.addEventListener('click', (e) => {
      if (e.target === cartOverlay) {
        closeCartDrawer();
      }
    });
  }

  /* --------------------------------------------------------------------------
     6. CHECKOUT MODAL REVIEW & SUBMISSION WORKFLOW
     -------------------------------------------------------------------------- */
  const openCheckoutModal = () => {
    if (cart.length === 0) {
      showToast('Your shopping bag is empty!', 'remove');
      return;
    }

    closeCartDrawer();

    // Populate Order Review List
    modalItemsPreview.innerHTML = '';
    let total = 0;
    let totalItems = 0;

    cart.forEach(item => {
      const product = products.find(p => p.id === item.id);
      if (!product) return;

      const lineTotal = product.price * item.quantity;
      total += lineTotal;
      totalItems += item.quantity;

      const row = document.createElement('div');
      row.className = 'mini-preview-row';
      row.innerHTML = `
        <span class="mini-preview-name">${item.quantity}x ${product.name}</span>
        <span class="mini-preview-total">₹${lineTotal.toLocaleString('en-IN')}</span>
      `;
      modalItemsPreview.appendChild(row);
    });

    if (modalItemCount) modalItemCount.textContent = totalItems;
    if (modalTotalAmount) modalTotalAmount.textContent = `₹${total.toLocaleString('en-IN')}`;

    // Reset view to Form
    checkoutViewForm.style.display = 'block';
    checkoutViewSuccess.style.display = 'none';

    checkoutModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeCheckoutModalHandler = () => {
    checkoutModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (proceedCheckoutBtn) proceedCheckoutBtn.addEventListener('click', openCheckoutModal);
  if (closeCheckoutModal) closeCheckoutModal.addEventListener('click', closeCheckoutModalHandler);

  if (checkoutModal) {
    checkoutModal.addEventListener('click', (e) => {
      if (e.target === checkoutModal) {
        closeCheckoutModalHandler();
      }
    });
  }

  // Handle Checkout Form Submission
  if (checkoutForm) {
    checkoutForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('cust-name');
      const emailInput = document.getElementById('cust-email');
      const addressInput = document.getElementById('cust-address');

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const addressVal = addressInput.value.trim();

      if (!nameVal || !emailVal || !addressVal) {
        showToast('Please fill in all required shipping fields', 'remove');
        return;
      }

      // Calculate paid total
      const totalPaid = cart.reduce((sum, item) => {
        const prod = products.find(p => p.id === item.id);
        return sum + (prod ? prod.price * item.quantity : 0);
      }, 0);

      // Generate random order reference
      const orderRef = '#ORD-' + Math.floor(10000 + Math.random() * 90000);

      // Populate Success Screen
      if (successCustomerName) successCustomerName.textContent = nameVal;
      if (receiptOrderId) receiptOrderId.textContent = orderRef;
      if (receiptAmountPaid) receiptAmountPaid.textContent = `₹${totalPaid.toLocaleString('en-IN')}`;

      // Switch views
      checkoutViewForm.style.display = 'none';
      checkoutViewSuccess.style.display = 'block';

      // Clear the Cart
      cart = [];
      saveCartToStorage();
      updateCartUI();

      // Show confirmation toast
      showToast(`Order ${orderRef} confirmed! Delivery in 2-3 business days.`, 'success');
    });
  }

  if (successContinueBtn) {
    successContinueBtn.addEventListener('click', () => {
      closeCheckoutModalHandler();
      window.location.hash = '#catalog';
    });
  }

  // Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (cartOverlay.classList.contains('active')) closeCartDrawer();
      if (checkoutModal.classList.contains('active')) closeCheckoutModalHandler();
    }
  });

  /* --------------------------------------------------------------------------
     7. EVENT DELEGATION FOR DYNAMIC BUTTONS
     -------------------------------------------------------------------------- */
  // 1. Add to Cart clicks from Catalog Grid
  productsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.add-cart-btn');
    if (btn) {
      const prodId = btn.dataset.id;
      addToCart(prodId);
    }
  });

  // 2. Quantity adjustments and Item Removal in Cart Drawer
  cartItemsList.addEventListener('click', (e) => {
    const increaseBtn = e.target.closest('.btn-increase');
    const decreaseBtn = e.target.closest('.btn-decrease');
    const removeBtn = e.target.closest('.remove-cart-item-btn');

    if (increaseBtn) {
      increaseQuantity(increaseBtn.dataset.id);
    } else if (decreaseBtn) {
      decreaseQuantity(decreaseBtn.dataset.id);
    } else if (removeBtn) {
      removeFromCart(removeBtn.dataset.id);
    }
  });

  if (clearCartBtn) clearCartBtn.addEventListener('click', clearCart);

  /* --------------------------------------------------------------------------
     8. CATEGORIES, SEARCH, SORTING & MOBILE MENU
     -------------------------------------------------------------------------- */
  // Category tabs
  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      categoryTabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });

      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      currentCategory = tab.dataset.category || 'all';
      renderCatalog();
    });
  });

  // Search input
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      if (clearSearchBtn) {
        clearSearchBtn.style.display = searchQuery.length > 0 ? 'block' : 'none';
      }
      renderCatalog();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      clearSearchBtn.style.display = 'none';
      searchInput.focus();
      renderCatalog();
    });
  }

  // Sort dropdown
  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      currentSort = sortSelect.value;
      renderCatalog();
    });
  }

  // Reset Filters button
  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      currentCategory = 'all';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      if (clearSearchBtn) clearSearchBtn.style.display = 'none';

      categoryTabs.forEach(t => {
        const isAll = t.dataset.category === 'all';
        t.classList.toggle('active', isAll);
        t.setAttribute('aria-selected', String(isAll));
      });

      renderCatalog();
    });
  }

  // Mobile menu toggle
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.classList.toggle('open', isOpen);
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Header scroll shadow
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    if (header) {
      if (scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  }, { passive: true });

  /* --------------------------------------------------------------------------
     9. TOAST NOTIFICATIONS
     -------------------------------------------------------------------------- */
  function showToast(message, type = 'success') {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let iconSvg = '';
    if (type === 'success') {
      iconSvg = `<svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>`;
    } else {
      iconSvg = `<svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18"><path fill-rule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>`;
    }

    toast.innerHTML = `
      ${iconSvg}
      <span>${escapeHtml(message)}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'toastSlideIn 0.25s ease-in reverse forwards';
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 250);
    }, 2800);
  }

  function escapeHtml(string) {
    const div = document.createElement('div');
    div.innerText = string;
    return div.innerHTML;
  }

  /* --------------------------------------------------------------------------
     10. INITIALIZATION
     -------------------------------------------------------------------------- */
  renderCatalog();
  loadCartFromStorage();
});
