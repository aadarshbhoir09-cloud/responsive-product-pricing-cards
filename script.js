/**
 * OrbitFlow — Responsive Product Pricing Cards
 * InternCircle Project 03
 * Vanilla JavaScript interactions, accessibility & dynamic pricing logic
 */

(function () {
  'use strict';

  const PLANS = {
    starter: {
      name: 'Starter',
      monthly: 499,
      yearly: 4790,
      monthlyNote: 'Billed monthly · Cancel anytime',
      yearlyNote: 'Billed annually · Save ₹1,198 (20%)',
      annualSaving: 1198,
      features: [
        'Up to 3 active workspaces',
        '10 GB encrypted cloud storage',
        'Core analytics dashboard',
        '5 automated workflows / month',
        'Standard email support',
      ],
    },
    pro: {
      name: 'Pro',
      monthly: 999,
      yearly: 9590,
      monthlyNote: 'Billed monthly · Most chosen plan',
      yearlyNote: 'Billed annually · Save ₹2,398 (20%)',
      annualSaving: 2398,
      features: [
        'Unlimited active workspaces',
        '100 GB high-speed cloud storage',
        'Advanced reports & exports',
        'Unlimited automated workflows',
        'Priority 24/7 chat support',
      ],
    },
    team: {
      name: 'Team',
      monthly: 1999,
      yearly: 19190,
      monthlyNote: 'Billed monthly · Up to 25 seats',
      yearlyNote: 'Billed annually · Save ₹4,798 (20%)',
      annualSaving: 4798,
      features: [
        'Up to 25 team member seats',
        '1 TB shared team storage',
        'Role-based access & SSO',
        'Custom API & webhook limits',
        'Dedicated success manager',
      ],
    },
  };

  let currentBilling = 'monthly';
  let selectedPlanKey = 'pro';
  let lastFocusedElement = null;
  let toastTimer = null;

  // DOM Elements
  const siteHeader = document.querySelector('.site-header');
  const menuToggle = document.getElementById('menu-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const toggleThumb = document.getElementById('toggle-thumb');
  const btnMonthly = document.getElementById('btn-monthly');
  const btnYearly = document.getElementById('btn-yearly');
  const billingStatus = document.getElementById('billing-status');
  const priceElements = document.querySelectorAll('[data-price]');
  const periodElements = document.querySelectorAll('[data-period]');
  const savingElements = document.querySelectorAll('[data-saving]');
  const planCtaButtons = document.querySelectorAll('.plan-cta');
  const navCtaBtn = document.getElementById('nav-cta-btn');
  const loginBtn = document.getElementById('login-btn');
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  const backToTopBtn = document.getElementById('back-to-top');
  const footerContactBtn = document.getElementById('footer-contact-btn');
  const footerPrivacyBtn = document.getElementById('footer-privacy-btn');

  // Modal Elements
  const planModal = document.getElementById('plan-modal');
  const modalClose = document.getElementById('modal-close');
  const modalFormView = document.getElementById('modal-form-view');
  const modalSuccessView = document.getElementById('modal-success-view');
  const modalTitle = document.getElementById('modal-title');
  const modalPlanBadge = document.getElementById('modal-plan-badge');
  const summaryPlanName = document.getElementById('summary-plan-name');
  const summaryCycle = document.getElementById('summary-cycle');
  const summaryPrice = document.getElementById('summary-price');
  const summarySavings = document.getElementById('summary-savings');
  const summaryFeatures = document.getElementById('summary-features');
  const modalMiniButtons = document.querySelectorAll('[data-modal-billing]');
  const checkoutForm = document.getElementById('checkout-form');
  const nameInput = document.getElementById('user-name');
  const emailInput = document.getElementById('user-email');
  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const successMessage = document.getElementById('success-message');
  const modalDoneBtn = document.getElementById('modal-done-btn');
  const toastEl = document.getElementById('toast');

  const prefersReducedMotion = () =>
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     Toast Helper
     -------------------------------------------------------------------------- */
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
  }

  /* --------------------------------------------------------------------------
     Sliding Billing Toggle Thumb
     -------------------------------------------------------------------------- */
  function positionToggleThumb() {
    const activeBtn = currentBilling === 'monthly' ? btnMonthly : btnYearly;
    const toggleWrap = activeBtn?.closest('.billing-toggle');
    if (!activeBtn || !toggleThumb || !toggleWrap) return;
    const wrapRect = toggleWrap.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const wrapStyle = window.getComputedStyle(toggleWrap);
    const borderLeft = parseFloat(wrapStyle.borderLeftWidth) || 0;
    const thumbLeft = parseFloat(window.getComputedStyle(toggleThumb).left) || 0;
    toggleThumb.style.width = `${btnRect.width}px`;
    toggleThumb.style.transform = `translateX(${btnRect.left - wrapRect.left - borderLeft - thumbLeft}px)`;
  }

  /* --------------------------------------------------------------------------
     Dynamic Price Switching
     -------------------------------------------------------------------------- */
  function setBillingCycle(cycle, { announce = true } = {}) {
    if (cycle !== 'monthly' && cycle !== 'yearly') return;
    currentBilling = cycle;
    const isYearly = cycle === 'yearly';

    // Update main toggle ARIA states
    btnMonthly.classList.toggle('is-active', !isYearly);
    btnMonthly.setAttribute('aria-pressed', String(!isYearly));
    btnYearly.classList.toggle('is-active', isYearly);
    btnYearly.setAttribute('aria-pressed', String(isYearly));
    positionToggleThumb();

    // Update modal mini toggle ARIA states
    modalMiniButtons.forEach((btn) => {
      const btnCycle = btn.getAttribute('data-modal-billing');
      btn.setAttribute('aria-pressed', String(btnCycle === cycle));
    });

    // Update card prices with smooth transition
    priceElements.forEach((el) => {
      const key = el.getAttribute('data-price');
      const plan = PLANS[key];
      if (!plan) return;
      const nextValue = String(plan[cycle]);

      if (prefersReducedMotion() || el.textContent === nextValue) {
        el.textContent = nextValue;
        return;
      }

      el.classList.add('is-updating');
      window.setTimeout(() => {
        el.textContent = nextValue;
        el.classList.remove('is-updating');
      }, 160);
    });

    periodElements.forEach((el) => {
      el.textContent = isYearly ? '/yr' : '/mo';
    });

    savingElements.forEach((el) => {
      const key = el.getAttribute('data-saving');
      const plan = PLANS[key];
      if (!plan) return;
      el.textContent = isYearly ? plan.yearlyNote : plan.monthlyNote;
      el.classList.toggle('is-yearly', isYearly);
    });

    if (announce && billingStatus) {
      billingStatus.textContent = isYearly
        ? 'Showing yearly prices in INR (₹) — you save 20% across all plans!'
        : 'Showing monthly prices in INR (₹). Switch to yearly to save 20%.';
    }

    // Keep modal summary synced if open
    if (planModal && !planModal.hidden) {
      updateModalSummary();
    }
  }

  btnMonthly.addEventListener('click', () => setBillingCycle('monthly'));
  btnYearly.addEventListener('click', () => setBillingCycle('yearly'));

  // Keyboard arrow navigation inside the billing toggle
  document.querySelector('.billing-toggle')?.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const next = currentBilling === 'monthly' ? 'yearly' : 'monthly';
      setBillingCycle(next);
      (next === 'monthly' ? btnMonthly : btnYearly).focus();
    }
  });

  window.addEventListener('resize', positionToggleThumb);

  /* --------------------------------------------------------------------------
     Header Scroll State & Mobile Menu
     -------------------------------------------------------------------------- */
  window.addEventListener(
    'scroll',
    () => {
      if (siteHeader) {
        siteHeader.classList.toggle('is-scrolled', window.scrollY > 18);
      }
    },
    { passive: true }
  );

  function closeMobileMenu() {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute('aria-expanded', 'false');
    primaryNav.classList.remove('is-open');
  }

  menuToggle?.addEventListener('click', () => {
    const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!expanded));
    primaryNav.classList.toggle('is-open', !expanded);
  });

  primaryNav?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('click', (event) => {
    if (
      primaryNav?.classList.contains('is-open') &&
      !primaryNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMobileMenu();
    }
  });

  navCtaBtn?.addEventListener('click', () => {
    closeMobileMenu();
    const proCard = document.querySelector('.pricing-card-pro');
    proCard?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'center' });
    showToast('Pro is our most popular plan — review it below!');
  });

  loginBtn?.addEventListener('click', () => {
    closeMobileMenu();
    showToast('Demo mode: Sign-in is simulated for this pricing showcase.');
  });

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  });

  footerContactBtn?.addEventListener('click', () => {
    showToast('Reach us anytime at support@orbitflow.demo');
  });

  footerPrivacyBtn?.addEventListener('click', () => {
    showToast('No personal data is sent or stored in this demo project.');
  });

  /* --------------------------------------------------------------------------
     Plan Selection & Accessible Modal
     -------------------------------------------------------------------------- */
  function updateModalSummary() {
    const plan = PLANS[selectedPlanKey];
    if (!plan) return;
    const isYearly = currentBilling === 'yearly';
    const priceText = `₹${plan[currentBilling]}${isYearly ? '/yr' : '/mo'}`;

    modalPlanBadge.textContent = selectedPlanKey === 'pro' ? 'Most Popular Plan' : 'Selected Plan';
    modalTitle.textContent = `Get started with ${plan.name}`;
    summaryPlanName.textContent = `${plan.name} Plan`;
    summaryCycle.textContent = isYearly ? 'Yearly billing (save 20%)' : 'Monthly billing';
    summaryPrice.textContent = priceText;
    summarySavings.textContent = isYearly
      ? `You are saving ₹${plan.annualSaving.toLocaleString('en-IN')} per year!`
      : `Switch to yearly to save ₹${plan.annualSaving.toLocaleString('en-IN')} every year.`;

    summaryFeatures.innerHTML = '';
    plan.features.forEach((feature) => {
      const li = document.createElement('li');
      li.textContent = feature;
      summaryFeatures.appendChild(li);
    });
  }

  function openPlanModal(planKey, triggerBtn) {
    selectedPlanKey = planKey;
    lastFocusedElement = triggerBtn || document.activeElement;

    // Update aria-pressed state on card CTA buttons
    planCtaButtons.forEach((btn) => {
      const isSelected = btn.getAttribute('data-plan') === planKey;
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    // Reset modal view
    modalFormView.hidden = false;
    modalSuccessView.hidden = true;
    nameError.textContent = '';
    emailError.textContent = '';
    updateModalSummary();

    planModal.hidden = false;
    document.body.style.overflow = 'hidden';
    window.setTimeout(() => nameInput?.focus(), 40);
  }

  function closePlanModal() {
    planModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  planCtaButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      openPlanModal(btn.getAttribute('data-plan'), btn);
    });
  });

  modalMiniButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setBillingCycle(btn.getAttribute('data-modal-billing'));
    });
  });

  modalClose?.addEventListener('click', closePlanModal);
  modalDoneBtn?.addEventListener('click', closePlanModal);

  planModal?.addEventListener('click', (event) => {
    if (event.target === planModal) closePlanModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (planModal && !planModal.hidden) {
        closePlanModal();
      } else if (primaryNav?.classList.contains('is-open')) {
        closeMobileMenu();
        menuToggle?.focus();
      }
    }
  });

  checkoutForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let valid = true;
    nameError.textContent = '';
    emailError.textContent = '';

    if (name.length < 2) {
      nameError.textContent = 'Please enter your full name.';
      valid = false;
    }

    if (!emailPattern.test(email)) {
      emailError.textContent = 'Please enter a valid email address.';
      valid = false;
    }

    if (!valid) return;

    const plan = PLANS[selectedPlanKey];
    const cycleLabel = currentBilling === 'yearly' ? 'yearly' : 'monthly';
    const priceLabel = `₹${plan[currentBilling]}${currentBilling === 'yearly' ? '/yr' : '/mo'}`;

    successMessage.textContent = `Thanks, ${name}! Your ${plan.name} plan (${cycleLabel} at ${priceLabel}) preview has been sent to ${email}.`;
    modalFormView.hidden = true;
    modalSuccessView.hidden = false;
    checkoutForm.reset();
    showToast(`${plan.name} plan confirmed (${priceLabel})!`);
    modalDoneBtn?.focus();
  });

  /* --------------------------------------------------------------------------
     FAQ Accordion
     -------------------------------------------------------------------------- */
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      const panelId = trigger.getAttribute('aria-controls');
      const panel = document.getElementById(panelId);

      // Close other panels for clean UX
      faqTriggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          const otherPanel = document.getElementById(other.getAttribute('aria-controls'));
          if (otherPanel) otherPanel.hidden = true;
        }
      });

      trigger.setAttribute('aria-expanded', String(!isExpanded));
      if (panel) panel.hidden = isExpanded;
    });
  });

  /* --------------------------------------------------------------------------
     Scroll Entrance Animations
     -------------------------------------------------------------------------- */
  const revealItems = document.querySelectorAll('.reveal');
  if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  }

  /* --------------------------------------------------------------------------
     Initialize
     -------------------------------------------------------------------------- */
  setBillingCycle('monthly', { announce: false });
  // Re-position thumb after web fonts finish loading so width is exact
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(positionToggleThumb);
  }
  window.setTimeout(positionToggleThumb, 120);
})();
