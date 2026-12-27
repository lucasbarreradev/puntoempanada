(() => {
  'use strict';
  const config = window.PUNTO_CONFIG, { products, money, calculate, message } = window.PuntoOrder;
  const $ = selector => document.querySelector(selector), $$ = selector => [...document.querySelectorAll(selector)];
  const cart = {}, form = $('#order-form');
  let promo = 'units', delivery = 'pickup', sending = false, lastSubmission = null, selectedCategory = null;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const interactionAnimations = new WeakMap();

  function animateInteraction(element, frames, duration) {
    if (reducedMotion.matches || !element?.animate) return;
    interactionAnimations.get(element)?.cancel();
    interactionAnimations.set(element, element.animate(frames, {
      duration,
      easing: 'cubic-bezier(.2,.75,.25,1)'
    }));
  }

  function animateReveal(element) {
    animateInteraction(element, [
      { opacity: .72, transform: 'translateY(8px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], 220);
  }

  function emphasizeCount(element) {
    animateInteraction(element, [
      { scale: 1 },
      { scale: 1.15, offset: .4 },
      { scale: 1 }
    ], 210);
  }
  const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const storage = { get(key) { try { return localStorage.getItem(key); } catch { return null; } }, set(key, value) { try { localStorage.setItem(key, value); } catch {/* Navigation and ordering work without storage. */ } } };
  const variantsFor = p => [{ ...p, cartKey: p.id }];
  function stepper(p, quantity, where) {
  const key = p.cartKey || p.id;
  const label = escape(p.name);

  return `<div class="stepper">
    <button type="button" data-product="${key}" data-change="-1"
      aria-label="Quitar una ${label}${where}" ${quantity ? '' : 'disabled'}>−</button>
    <output aria-label="Cantidad de ${label}">${quantity}</output>
    <button type="button" class="plus" data-product="${key}" data-change="1"
      aria-label="Agregar una ${label}${where}" ${quantity >= 120 ? 'disabled' : ''}>+</button>
  </div>`;
}
  const menuOrder = [...products].sort((a, b) => a.name.localeCompare(b.name, 'es-AR', { numeric: true }));
  let empanadaNumber = 0;
  menuOrder.forEach(p => {
    const variants = variantsFor(p);
    variants.forEach(variant => { cart[variant.cartKey] = { quantity: 0 }; });
    const article = document.createElement('article'); article.className = `product ${p.category}${p.image ? ' has-image' : ''}`; article.id = `product-${p.id}`;
    const mark = p.category === 'pizza' ? 'P' : p.category === 'bebida' ? 'B' : p.category === 'promotion' ? '★' : String(++empanadaNumber).padStart(2, '0');
    const isPremium = p.category === 'empanada' && p.price === config.premiumUnitPrice;
    const typeBadge = p.category === 'empanada'
      ? `<span class="empanada-type ${isPremium ? 'special' : 'common'}">${isPremium ? 'Especial' : 'Común'}</span>`
      : '';
    article.innerHTML = `
  ${p.image ? `<div class="product-media">
    <img src="${escape(p.image)}?v=normalizadas-2"
      alt="${escape(p.name)}" loading="lazy" decoding="async">
  </div>` : ''}
  <div class="product-title">
    <span class="product-mark" aria-hidden="true">${mark}</span>
    <div class="product-heading"><h3>${escape(p.name)}</h3>${typeBadge}</div>
  </div>
  <p class="${p.ingredients ? 'ingredient-copy' : ''}">
    ${escape(p.ingredients || p.description || 'Producto para compartir')}
  </p>
  <div class="product-bottom">
    <span>${money(p.price || config.unitPrice)}</span>
    ${stepper(p, 0, '')}
  </div>`;
    const listSelector = { empanada: '#empanada-list', pizza: '#pizza-list', bebida: '#beverage-list', promotion: '#promotion-list' }[p.category];
    const list = $(listSelector);
    if (list) list.append(article);
  });
  function order() { return calculate(cart, promo, delivery, config); }
  function promoIssue(current) {
    if (!current.promoIncomplete) return '';
    if (promo === 'half') return `La media docena requiere 6 empanadas comunes. Sumá ${6 - current.standardEmpanadas} más de esos gustos.`;
    if (promo === 'dozen') return `La docena de $25.000 requiere 12 empanadas comunes. Sumá ${12 - current.standardEmpanadas} más de esos gustos.`;
    if (promo === 'premium-dozen') return current.premiumEmpanadas
      ? `La docena con gustos especiales requiere 12 empanadas. Sumá ${12 - current.empanadas} más.`
      : 'Para la docena de $30.000 elegí al menos una empanada especial y completá 12 en total.';
    return '';
  }
  function render() {
    const current = order();
    products.forEach(p => { const item = $(`#product-${p.id}`), variants = variantsFor(p); if (!item) return; item.classList.toggle('selected', variants.some(variant => cart[variant.cartKey].quantity > 0)); variants.forEach(variant => { const quantity = cart[variant.cartKey].quantity, minus = item.querySelector(`[data-product="${variant.cartKey}"][data-change="-1"]`), plus = item.querySelector(`[data-product="${variant.cartKey}"][data-change="1"]`); if (!minus || !plus) return; minus.closest('.stepper').querySelector('output').value = quantity; minus.disabled = !quantity; plus.disabled = quantity >= 120; }); });
    $$('[name="promo"]').forEach(input => { input.checked = input.value === promo; });
    $('#promo-clear').hidden = promo === 'units';
    const commonPromoNote = promo === 'half'
      ? 'La promo de media docena solo aplica a empanadas con la etiqueta «Común». Los gustos especiales se cobran aparte.'
      : promo === 'dozen'
        ? 'La promo de docena de $25.000 solo aplica a empanadas con la etiqueta «Común». Los gustos especiales se cobran aparte.'
        : '';
    [$('#promo-selection-note'), $('#empanada-promo-note')].forEach(note => {
      note.hidden = !commonPromoNote;
      note.textContent = commonPromoNote;
    });
    const target = current.promoTarget;
    const progressCount = promo === 'half' || promo === 'dozen' ? current.standardEmpanadas : current.empanadas;
    const missing = Math.max(0, target - progressCount);
    const applied = [
      current.halfDozens && `${current.halfDozens} media${current.halfDozens === 1 ? '' : 's'} docena${current.halfDozens === 1 ? '' : 's'} comunes`,
      current.standardDozens && `${current.standardDozens} docena${current.standardDozens === 1 ? '' : 's'} comunes`,
      current.premiumDozens && `${current.premiumDozens} docena${current.premiumDozens === 1 ? '' : 's'} con especiales`
    ].filter(Boolean).join(' · ');
    $('#promo-progress').textContent = current.promoIncomplete
      ? promoIssue(current)
      : progressCount < target
        ? `${progressCount} de ${target} empanadas ${promo === 'half' || promo === 'dozen' ? 'comunes ' : ''}· ${missing === 1 ? 'falta 1' : 'faltan ' + missing} para completar ${target === 6 ? 'la media docena' : 'una docena'}`
        : `${current.empanadas} empanadas · ${applied || 'precio por unidad'}`;
    $('#progress-fill').style.width = `${Math.min(100, progressCount / target * 100)}%`;
    $('#nav-count').textContent = current.quantity; $('#cart-count').textContent = `${current.quantity} ${current.quantity === 1 ? 'producto' : 'productos'}`;
    $('#cart-items').innerHTML = current.items.length ? current.items.map(p => `<div class="cart-row"><div><strong>${escape(p.name)}${p.category === 'pizza' ? ' · pizza' : p.category === 'bebida' ? ' · bebida' : p.category === 'promotion' ? ' · promo' : ''}</strong><small>${p.category === 'empanada' ? (p.price === config.premiumUnitPrice ? 'Especial' : 'Común') + ' · ' + money(p.price || config.unitPrice) + ' por unidad' : p.category === 'promotion' ? escape(p.description) : money(p.price) + ' cada una'}</small></div>${stepper(p, p.quantity, ' en tu pedido')}</div>`).join('') : '<div class="empty-cart"><div class="empty-icon" aria-hidden="true">＋</div><h3>Acá empieza un buen plan.</h3><p>Sumá tus favoritos del menú<br>y armá algo rico.</p></div>';
    $('#cart-totals').hidden = !current.items.length;
    $('#clear-cart').disabled = !current.items.length || sending;
    const line = (label, value, extra = '') => `<div class="total-line ${extra}"><span>${label}</span><span>${value}</span></div>`;
    $('#cart-totals').innerHTML = `<div class="totals">${current.halfDozens ? line(`${current.halfDozens} × media docena común`, money(current.halfDozens * config.halfDozenPrice)) : ''}${current.standardDozens ? line(`${current.standardDozens} × docena común`, money(current.standardDozens * config.dozenPrice)) : ''}${current.premiumDozens ? line(`${current.premiumDozens} × docena con especiales`, money(current.premiumDozens * config.premiumDozenPrice)) : ''}${current.extrasStandard ? line(`${current.extrasStandard} empanadas comunes por unidad`, money(current.extrasStandard * config.unitPrice)) : ''}${current.extrasPremium ? line(`${current.extrasPremium} empanadas especiales por unidad`, money(current.extrasPremium * config.premiumUnitPrice)) : ''}${current.pizzas ? line('Pizzas', money(current.pizzas)) : ''}${current.beverages ? line('Bebidas', money(current.beverages)) : ''}${current.promotions ? line('Promociones', money(current.promotions)) : ''}${line('Envío', current.shipping ? money(current.shipping) : 'Sin costo')}<div class="total-line grand-total"><span>Total <small>ARS</small></span><strong>${money(current.total)}</strong></div></div>`;
    $('#submit-order').disabled = !current.items.length || current.promoIncomplete || sending;
    $('#promo-checkout-note').hidden = !current.promoIncomplete;
    $('#promo-checkout-note').textContent = promoIssue(current);
    $('#address-field').hidden = delivery !== 'delivery'; form.elements.address.required = delivery === 'delivery'; form.elements.address.disabled = delivery !== 'delivery';
    $('#pedido').hidden = !selectedCategory && !current.items.length;
    $('#mobile-cart').hidden = !current.items.length; $('#mobile-count').textContent = current.quantity; $('#mobile-total').textContent = money(current.total);
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-change]');
    if (!button) return;
    const id = button.dataset.product;
    const change = button.dataset.change;
    const inCart = Boolean(button.closest('#cart-items'));
    cart[id].quantity = Math.min(120, Math.max(0, cart[id].quantity + Number(change)));
    $('#send-status').textContent = '';
    render();
    const updatedButton = inCart
      ? $(`#cart-items [data-product="${id}"][data-change="${change}"]`)
      : button;
    emphasizeCount(updatedButton?.closest('.stepper')?.querySelector('output'));
    emphasizeCount($('#nav-count'));
    emphasizeCount($('#mobile-count'));
    if (inCart && updatedButton && !updatedButton.disabled) updatedButton.focus({ preventScroll: true });
  });
  $('#clear-cart').addEventListener('click', () => {
    Object.values(cart).forEach(item => { item.quantity = 0; });
    promo = 'units';
    lastSubmission = null;
    $('#form-error').hidden = true;
    $('#form-error').textContent = '';
    $('#send-status').textContent = 'Se quitaron todos los productos del pedido.';
    render();
    animateReveal($('#cart-items .empty-cart'));
  });
  document.addEventListener('change', event => { const input = event.target; if (input.name === 'promo') { promo = input.value; render(); } if (input.name === 'delivery') { delivery = input.value; render(); } });
  const categoryNames = { empanadas: 'Empanadas', pizzas: 'Pizzas', bebidas: 'Bebidas', promociones: 'Promociones' };
  function openCategory(category) {
    if (!categoryNames[category]) return;
    selectedCategory = category;
    $('#category-home').hidden = true; $('#category-view').hidden = false;
    $('#category-title').textContent = categoryNames[category];
    $$('.category-panel').forEach(panel => { panel.hidden = panel.id !== `panel-${category}`; });
    render();
    $('#category-title').focus({ preventScroll: true });
    $('#menu').scrollIntoView({ block: 'start' });
    animateReveal($('#category-view'));
  }
  document.addEventListener('click', event => { const button = event.target.closest('[data-category]'); if (button) openCategory(button.dataset.category); });
  $('#category-back')?.addEventListener('click', () => {
    selectedCategory = null; $('#category-view').hidden = true; $('#category-home').hidden = false;
    render(); $('#menu-title').setAttribute('tabindex', '-1'); $('#menu-title').focus({ preventScroll: true }); $('#menu').scrollIntoView({ block: 'start' });
    animateReveal($('#category-home'));
  });
  $('#promo-to-empanadas')?.addEventListener('click', () => openCategory('empanadas'));
  $('#promo-clear')?.addEventListener('click', () => { promo = 'units'; render(); });
  $('.nav-order')?.addEventListener('click', () => { if ($('#pedido').hidden) openCategory('empanadas'); });
  // No nombres, direcciones, notas, URLs de WhatsApp ni medios de pago en Analytics.
  let analyticsReady = false;
  let statisticsEnabled = storage.get('punto-analytics-consent') !== 'no';
  const validMeasurementId = /^G-[A-Z0-9]+$/.test(config.gaMeasurementId);
  function enableAnalytics() {
    if (!validMeasurementId || analyticsReady) return;
    window[`ga-disable-${config.gaMeasurementId}`] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    window.gtag('js', new Date()); window.gtag('config', config.gaMeasurementId, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const script = document.createElement('script'); script.async = true; script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(config.gaMeasurementId)}`; document.head.append(script); analyticsReady = true;
  }
  form.addEventListener('submit', event => {
    event.preventDefault(); if (sending) return;
    const current = order(), customer = { name: form.elements.customer.value.trim(), address: form.elements.address.value.trim(), payment: form.elements.payment.value, notes: form.elements.notes.value.trim(), delivery };
    const error = current.promoIncomplete ? promoIssue(current) : !current.items.length ? 'Sumá algún producto para armar tu pedido.' : !customer.name ? 'Completá tu nombre.' : delivery === 'delivery' && !customer.address ? 'Completá tu dirección para el envío.' : !customer.payment ? 'Elegí cómo vas a abonar.' : '';
    $('#form-error').hidden = !error; $('#form-error').textContent = error; if (error) return;
    const signature = JSON.stringify({ items: current.items.map(p => [p.id, p.quantity]), promo, delivery, customer, total: current.total });
    const duplicate = lastSubmission?.signature === signature;
    const id = duplicate ? lastSubmission.id : `PE-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const url = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message(current, customer, config))}`;
    sending = true; render(); let navigated = false;
    const go = () => { if (navigated) return; navigated = true; window.location.assign(url); $('#send-status').textContent = 'Tu pedido está listo en WhatsApp. Recordá enviar el mensaje; el local confirma disponibilidad y entrega.'; setTimeout(() => { sending = false; render(); }, 1800); };
    if (!duplicate && analyticsReady && statisticsEnabled) {
      window.gtag('event', 'generate_lead', { currency: 'ARS', value: current.total, order_id: id, shipping: current.shipping, empanada_quantity: current.empanadas, pizza_quantity: current.items.filter(p => p.category === 'pizza').reduce((n, p) => n + p.quantity, 0), beverage_quantity: current.items.filter(p => p.category === 'bebida').reduce((n, p) => n + p.quantity, 0), promotion_quantity: current.items.filter(p => p.category === 'promotion').reduce((n, p) => n + p.quantity, 0), promotion: current.mode, delivery_type: delivery, lead_source: 'whatsapp', event_callback: go, event_timeout: 800 });
      setTimeout(go, 1000);
    } else go();
    lastSubmission = { signature, id };
  });
  render();
  const dialog = $('#privacy-dialog');
  $('#privacy-open')?.addEventListener('click', () => dialog?.showModal());
  $('#privacy-close')?.addEventListener('click', () => dialog?.close());

  if (statisticsEnabled) enableAnalytics();
  $('#revoke-analytics')?.addEventListener('click', () => {
    statisticsEnabled = false;
    storage.set('punto-analytics-consent', 'no');
    window[`ga-disable-${config.gaMeasurementId}`] = true;
    window.gtag?.('consent', 'update', { analytics_storage: 'denied' });
    const hosts = location.hostname.split('.');
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (!/^_ga($|_)/.test(name)) continue;
      document.cookie = `${name}=; Max-Age=0; path=/`;
      for (let i = 0; i < hosts.length - 1; i++) {
        document.cookie = `${name}=; Max-Age=0; path=/; domain=.${hosts.slice(i).join('.')}`;
      }
    }
    const status = $('#privacy-status');
    if (status) status.textContent = 'Estadísticas desactivadas en este navegador.';
  });
})();
