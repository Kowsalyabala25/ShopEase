/**
 * ============================================================================
 * PRICEPRO – SAAS PRICING PLANS
 * InternCircle Web Development Internship Project
 * Author: Kowsalya B
 *
 * Features:
 * 1. Monthly / Yearly billing toggle with dynamic price animation.
 * 2. Real-time yearly savings indicators.
 * 3. Interactive plan selection modal dialog with checkout confirmation.
 * 4. Toast notification system for instant feedback.
 * 5. Responsive mobile drawer navigation.
 * 6. Sticky header elevation & smooth scrolling scrollspy.
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // State
  let isYearly = false;
  let activeSelectedPlan = {
    name: 'Professional',
    price: 499,
    period: 'month',
    billing: 'Monthly',
    savings: ''
  };

  // Pricing Data Config
  const pricingData = {
    starter: {
      monthly: { price: '0', period: '/ month', subtext: 'Free forever &bull; No credit card required' },
      yearly:  { price: '0', period: '/ month', subtext: 'Free forever &bull; No credit card required' }
    },
    pro: {
      monthly: { price: '499', period: '/ month', subtext: 'Billed monthly &bull; Cancel anytime', tablePrice: '₹499/mo' },
      yearly:  { price: '399', period: '/ month', subtext: 'Billed annually at ₹4,788/yr (Save ₹1,200/yr!)', tablePrice: '₹399/mo (Save 20%)' }
    },
    ent: {
      monthly: { price: '999', period: '/ month', subtext: 'Billed monthly &bull; Full enterprise suite', tablePrice: '₹999/mo' },
      yearly:  { price: '799', period: '/ month', subtext: 'Billed annually at ₹9,588/yr (Save ₹2,400/yr!)', tablePrice: '₹799/mo (Save 20%)' }
    }
  };

  // DOM Elements
  const header = document.getElementById('header');
  const navToggle = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const billingToggle = document.getElementById('billing-toggle');
  const labelMonthly = document.getElementById('label-monthly');
  const labelYearly = document.getElementById('label-yearly');

  // Price Elements
  const starterPrice = document.getElementById('starter-price');
  const starterPeriod = document.getElementById('starter-period');
  const starterSubtext = document.getElementById('starter-subtext');

  const proPrice = document.getElementById('pro-price');
  const proPeriod = document.getElementById('pro-period');
  const proSubtext = document.getElementById('pro-subtext');

  const entPrice = document.getElementById('ent-price');
  const entPeriod = document.getElementById('ent-period');
  const entSubtext = document.getElementById('ent-subtext');

  // Table price elements
  const tblProPrice = document.getElementById('tbl-pro-price');
  const tblEntPrice = document.getElementById('tbl-ent-price');

  // Buttons & Modal Elements
  const selectPlanButtons = document.querySelectorAll('.select-plan-btn');
  const planModal = document.getElementById('plan-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalCancelBtn = document.getElementById('modal-cancel-btn');
  const modalConfirmBtn = document.getElementById('modal-confirm-btn');
  const modalPlanName = document.getElementById('modal-plan-name');
  const summaryTier = document.getElementById('summary-tier');
  const summaryBilling = document.getElementById('summary-billing');
  const summaryPrice = document.getElementById('summary-price');
  const summarySavingsRow = document.getElementById('summary-savings-row');
  const summarySavings = document.getElementById('summary-savings');

  // Toast Container
  const toastContainer = document.getElementById('toast-container');

  /* --------------------------------------------------------------------------
     1. BILLING TOGGLE SWITCH & DYNAMIC PRICE UPDATES
     -------------------------------------------------------------------------- */
  const updatePricingDisplay = () => {
    const mode = isYearly ? 'yearly' : 'monthly';

    // Update active label styles
    if (labelMonthly && labelYearly) {
      if (isYearly) {
        labelMonthly.style.color = 'var(--slate-500)';
        labelYearly.style.color = 'var(--purple-700)';
      } else {
        labelMonthly.style.color = 'var(--navy-950)';
        labelYearly.style.color = 'var(--slate-500)';
      }
    }

    // Animate price elements
    const animatePriceChange = (element, newPrice) => {
      if (!element) return;
      element.style.transform = 'scale(0.85)';
      element.style.opacity = '0.5';
      setTimeout(() => {
        element.textContent = newPrice;
        element.style.transform = 'scale(1)';
        element.style.opacity = '1';
      }, 150);
    };

    // Starter
    animatePriceChange(starterPrice, pricingData.starter[mode].price);
    if (starterPeriod) starterPeriod.textContent = pricingData.starter[mode].period;
    if (starterSubtext) starterSubtext.innerHTML = pricingData.starter[mode].subtext;

    // Professional
    animatePriceChange(proPrice, pricingData.pro[mode].price);
    if (proPeriod) proPeriod.textContent = pricingData.pro[mode].period;
    if (proSubtext) proSubtext.innerHTML = pricingData.pro[mode].subtext;
    if (tblProPrice) tblProPrice.textContent = pricingData.pro[mode].tablePrice;

    // Enterprise
    animatePriceChange(entPrice, pricingData.ent[mode].price);
    if (entPeriod) entPeriod.textContent = pricingData.ent[mode].period;
    if (entSubtext) entSubtext.innerHTML = pricingData.ent[mode].subtext;
    if (tblEntPrice) tblEntPrice.textContent = pricingData.ent[mode].tablePrice;

    // Toast alert on switch
    if (isYearly) {
      showToast('Yearly billing active: You save 20% across paid plans!', 'success');
    } else {
      showToast('Switched to monthly billing.', 'info');
    }
  };

  if (billingToggle) {
    billingToggle.addEventListener('change', () => {
      isYearly = billingToggle.checked;
      updatePricingDisplay();
    });
  }

  /* --------------------------------------------------------------------------
     2. PLAN SELECTION MODAL SYSTEM
     -------------------------------------------------------------------------- */
  const openPlanModal = (planName, monthlyPrice, yearlyPrice) => {
    const selectedPrice = isYearly ? yearlyPrice : monthlyPrice;
    const billingType = isYearly ? 'Annual Billing (20% Off)' : 'Monthly Billing';

    activeSelectedPlan = {
      name: planName,
      price: selectedPrice,
      billing: billingType,
      isYearly: isYearly
    };

    // Populate modal contents
    if (modalPlanName) modalPlanName.textContent = `${planName} Plan`;
    if (summaryTier) summaryTier.textContent = `${planName} Tier`;
    if (summaryBilling) summaryBilling.textContent = billingType;

    if (summaryPrice) {
      if (selectedPrice === '0' || selectedPrice === 0) {
        summaryPrice.textContent = '₹0 (Free Forever)';
      } else {
        if (isYearly) {
          const totalAnnual = parseInt(selectedPrice, 10) * 12;
          summaryPrice.textContent = `₹${selectedPrice} / month (₹${totalAnnual.toLocaleString()} billed yearly)`;
        } else {
          summaryPrice.textContent = `₹${selectedPrice} / month`;
        }
      }
    }

    if (summarySavingsRow && summarySavings) {
      if (isYearly && selectedPrice !== '0' && selectedPrice !== 0) {
        summarySavingsRow.style.display = 'flex';
        const savedAmount = planName === 'Enterprise' ? 'Save ₹2,400/yr (20% off)' : 'Save ₹1,200/yr (20% off)';
        summarySavings.textContent = savedAmount;
      } else {
        summarySavingsRow.style.display = 'none';
      }
    }

    // Display modal
    if (planModal) {
      planModal.classList.add('active');
      planModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
  };

  const closePlanModal = () => {
    if (planModal) {
      planModal.classList.remove('active');
      planModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  };

  // Attach plan select button clicks
  selectPlanButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const planName = btn.dataset.plan;
      const monthlyPrice = btn.dataset.priceMonthly;
      const yearlyPrice = btn.dataset.priceYearly;
      openPlanModal(planName, monthlyPrice, yearlyPrice);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closePlanModal);
  if (modalCancelBtn) modalCancelBtn.addEventListener('click', closePlanModal);

  // Close modal when clicking on overlay background
  if (planModal) {
    planModal.addEventListener('click', (e) => {
      if (e.target === planModal) {
        closePlanModal();
      }
    });
  }

  // Close modal on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && planModal && planModal.classList.contains('active')) {
      closePlanModal();
    }
  });

  // Confirm checkout button action
  if (modalConfirmBtn) {
    modalConfirmBtn.addEventListener('click', () => {
      closePlanModal();
      const plan = activeSelectedPlan.name;
      const freq = activeSelectedPlan.isYearly ? 'annual' : 'monthly';
      showToast(`Success! Proceeding to setup for ${plan} Plan (${freq}). Welcome to PricePro!`, 'success');
    });
  }

  /* --------------------------------------------------------------------------
     3. TOAST NOTIFICATION SYSTEM
     -------------------------------------------------------------------------- */
  function showToast(message, type = 'info') {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;

    let iconSvg = '';
    if (type === 'success') {
      iconSvg = `<svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>`;
    } else {
      iconSvg = `<svg viewBox="0 0 20 20" fill="currentColor" width="20" height="20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/></svg>`;
    }

    toast.innerHTML = `
      ${iconSvg}
      <span>${escapeHtml(message)}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = 'toastSlide 0.25s ease-in reverse forwards';
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 250);
    }, 3200);
  }

  /* --------------------------------------------------------------------------
     4. MOBILE MENU & HEADER SCROLL SHADOW
     -------------------------------------------------------------------------- */
  if (navToggle && navMenu) {
    const toggleMenu = () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    const closeMenu = () => {
      navMenu.classList.remove('open');
      navToggle.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };

    navToggle.addEventListener('click', toggleMenu);

    navLinks.forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }

  // Header scroll shadow
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    if (header) {
      if (scrollY > 25) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
  }, { passive: true });

  /* --------------------------------------------------------------------------
     5. UTILITY SANITIZATION
     -------------------------------------------------------------------------- */
  function escapeHtml(string) {
    const div = document.createElement('div');
    div.innerText = string;
    return div.innerHTML;
  }
});
