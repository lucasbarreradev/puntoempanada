/* Lógica de precios compartida por la página y las pruebas. Importes en pesos ARS. */
(function (root) {
  'use strict';
  const products = [
    { id: 'matambre', name: 'Matambre', ingredients: 'Matambre, cebolla, morrón, zanahoria y verdeo.', category: 'empanada', price: 3000 },
    { id: 'dulce', name: 'Dulces', ingredients: 'Carne molida, cebolla, morrón, pasas de uva, aceitunas y huevo.', category: 'empanada' },
    { id: 'osobuco', name: 'Osobuco', ingredients: 'Osobuco, cebolla, morrón, zanahoria y vino.', category: 'empanada', price: 3000 },
    { id: 'vacio', name: 'Vacío', ingredients: 'Vacío, morrón, cebolla, zanahoria, ajo y vino.', category: 'empanada', price: 3000 },
    { id: 'bondiola', name: 'Bondiola', ingredients: 'Bondiola de cerdo, morrón, cebolla, zanahoria y cerveza negra.', category: 'empanada', price: 3000 },
    { id: 'verdura', name: 'Verdura', description: 'Acelga o espinaca, salsa blanca y queso', ingredients: 'Acelga o espinaca, manteca, cebolla, morrón, harina, leche y queso cremoso.', category: 'empanada' },
    { id: 'saltena', name: 'Salteñas', ingredients: 'Carne cortada a cuchillo, cebolla, morrón, papa, huevo y verdeo.', category: 'empanada', price: 3000 },
    { id: 'salada', name: 'Saladas', ingredients: 'Carne molida, cebolla, morrón, huevo y aceitunas.', category: 'empanada' },
    { id: 'picante', name: 'Picantes', ingredients: 'Carne molida, cebolla, morrón, ají y ajo.', category: 'empanada' },
    { id: 'pollo', name: 'Pollo', ingredients: 'Pollo, cebolla, morrón y verdeo.', category: 'empanada' },
    { id: 'choclo', name: 'Choclo', ingredients: 'Choclo, morrón, cebolla y salsa blanca.', category: 'empanada' },
    { id: 'roquefort', name: 'Roquefort', ingredients: 'Roquefort y queso muzzarella.', category: 'empanada' },
    { id: 'capresse', name: 'Capresse', ingredients: 'Albahaca, tomate cherry, ajo y queso.', category: 'empanada' },
    { id: 'jamon-queso', name: 'Jamón y queso', description: 'Jamón y queso', category: 'empanada' },
    { id: 'empanada-cuatro-quesos', name: '4 quesos', ingredients: 'Queso sardo, muzzarella, roquefort y queso cremoso.', category: 'empanada' },
    { id: 'chorizo-pomarola', name: 'Chorizo a la pomarola', ingredients: 'Chorizo, cebolla, morrón, zanahoria y puré de tomate.', category: 'empanada' },
    { id: 'cheeseburger', name: 'Cheeseburger', ingredients: 'Carne molida, cebolla, bacon y cheddar.', category: 'empanada' },
    { id: 'arabe', name: 'Árabe', ingredients: 'Carne molida, morrón, cebolla, limón y puré de tomate.', category: 'empanada' },
    { id: 'muzza', name: 'Muzzarella', ingredients: 'Muzzarella y orégano.', category: 'pizza', price: 12000 },
    { id: 'napolitana', name: 'Napolitana', ingredients: 'Muzzarella, tomate y ajo.', category: 'pizza', price: 14000 },
    { id: 'especial', name: 'Especial', ingredients: 'Muzzarella, jamón y huevo.', category: 'pizza', price: 14000 },
    { id: 'huevo', name: 'Huevo', ingredients: 'Huevo y orégano.', category: 'pizza', price: 14000 },
    { id: 'cuatro-quesos', name: '4 quesos', ingredients: 'Muzzarella, sardo, cremoso y roquefort.', category: 'pizza', price: 20000 },
    { id: 'fugazzeta', name: 'Fugazzeta', ingredients: 'Cebolla caramelizada y orégano.', category: 'pizza', price: 14000 },
    { id: 'pizza-roquefort', name: 'Roquefort', ingredients: 'Muzzarella y roquefort.', category: 'pizza', price: 16000 },
    { id: 'aquarius-manzana-500', name: 'Aquarius Manzana 500 ml', description: 'Botella de 500 ml', image: 'assets/aquarius-manzana-500.png', category: 'bebida', price: 2200 },
    { id: 'aquarius-manzana-1500', name: 'Aquarius Manzana 1,5 L', description: 'Botella de 1,5 L', image: 'assets/aquarius-manzana-1500.png', category: 'bebida', price: 4400 },
    { id: 'aquarius-pera-500', name: 'Aquarius Pera 500 ml', description: 'Botella de 500 ml', image: 'assets/aquarius-pera-500.png', category: 'bebida', price: 2200 },
    { id: 'aquarius-pera-1500', name: 'Aquarius Pera 1,5 L', description: 'Botella de 1,5 L', image: 'assets/aquarius-pera-1500.png', category: 'bebida', price: 4400 },
    { id: 'brahma-1000', name: 'Cerveza Brahma 1 L', description: 'Botella de 1 L', image: 'assets/brahma-1000.png', category: 'bebida', price: 5000 },
    { id: 'quilmes-1000', name: 'Cerveza Quilmes 1 L', description: 'Botella de 1 L', image: 'assets/quilmes-1000.png', category: 'bebida', price: 5000 },
    { id: 'schneider-710', name: 'Cerveza Schneider 710 ml', description: 'Lata de 710 ml', image: 'assets/schneider-710.png', category: 'bebida', price: 3500 },
    { id: 'coca-lata-354', name: 'Coca-Cola lata 354 ml', description: 'Lata de 354 ml', image: 'assets/coca-lata-354.png', category: 'bebida', price: 1900 },
    { id: 'coca-500', name: 'Coca-Cola 500 ml', description: 'Botella de 500 ml', image: 'assets/coca-500.png', category: 'bebida', price: 2200 },
    { id: 'coca-1000', name: 'Coca-Cola 1 L', description: 'Botella de 1 L', image: 'assets/coca-1000.png', category: 'bebida', price: 3900 },
    { id: 'coca-1500', name: 'Coca-Cola 1,5 L', description: 'Botella de 1,5 L', image: 'assets/coca-1500.png', category: 'bebida', price: 5000 },
    { id: 'coca-2500', name: 'Coca-Cola 2,5 L', description: 'Botella de 2,5 L', image: 'assets/coca-2500.png', category: 'bebida', price: 6900 },
    { id: 'coca-retornable-2500', name: 'Coca-Cola retornable 2,5 L', description: 'Botella retornable de 2,5 L', image: 'assets/coca-retornable-2500.png', category: 'bebida', price: 5800 },
    { id: 'pritty-2250', name: 'Pritty 2,25 L', description: 'Botella de 2,25 L', image: 'assets/pritty-2250.png', category: 'bebida', price: 3100 },
    { id: 'sprite-500', name: 'Sprite 500 ml', description: 'Botella de 500 ml', image: 'assets/sprite-500.png', category: 'bebida', price: 2200 },
    { id: 'sprite-1500', name: 'Sprite 1,5 L', description: 'Botella de 1,5 L', image: 'assets/sprite-1500.png', category: 'bebida', price: 5000 },
    { id: 'sprite-2500', name: 'Sprite 2,5 L', description: 'Botella de 2,5 L', image: 'assets/sprite-2500.png', category: 'bebida', price: 6800 },
    { id: 'sprite-retornable-2000', name: 'Sprite retornable 2 L', description: 'Botella retornable de 2 L', image: 'assets/sprite-retornable-2000.png', category: 'bebida', price: 4900 },
    { id: 'promo-pizzas-sprite', name: '2 pizzas + Sprite 1,5 L', description: '1 pizza Muzzarella + 1 pizza Especial + 1 Sprite de 1,5 L.', image: 'assets/promo-pizzas-sprite.jpg', category: 'promotion', price: 28000 },
    { id: 'promo-pollo-dulces', name: '6 Pollo + 6 Dulces', description: 'Una docena: 6 empanadas de Pollo y 6 Dulces.', category: 'promotion', price: 22000 },
    { id: 'promo-pollo-saladas', name: '6 Pollo + 6 Saladas', description: 'Una docena: 6 empanadas de Pollo y 6 Saladas.', category: 'promotion', price: 22000 }
  ];
  const money = value => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(value);

  // Prueba las combinaciones de docenas y medias docenas comunes y elige el menor total válido.
  function priceDozens(standard, premium, config, requiredStandard = 0, requiredPremium = 0) {
    let best = null;
    const fullDozens = Math.floor((standard + premium) / 12);
    for (let standardDozens = requiredStandard; standardDozens <= Math.floor(standard / 12); standardDozens++) {
      const availableStandard = standard - standardDozens * 12;
      for (let premiumDozens = requiredPremium; premiumDozens <= Math.floor((availableStandard + premium) / 12); premiumDozens++) {
        if (standardDozens + premiumDozens !== fullDozens) continue;
        if (premiumDozens > premium) continue;
        const usedPremium = Math.min(premium, premiumDozens * 12);
        const usedStandard = premiumDozens * 12 - usedPremium;
        if (usedStandard > availableStandard) continue;
        const remainingStandard = availableStandard - usedStandard;
        const halfDozens = Math.floor(remainingStandard / 6);
        const extrasStandard = remainingStandard - halfDozens * 6;
        const extrasPremium = premium - usedPremium;
        const total = standardDozens * config.dozenPrice + premiumDozens * config.premiumDozenPrice
          + halfDozens * config.halfDozenPrice
          + extrasStandard * config.unitPrice + extrasPremium * config.premiumUnitPrice;
        const candidate = { standardDozens, premiumDozens, halfDozens, extrasStandard, extrasPremium, total };
        if (!best || total < best.total || (total === best.total && standardDozens + premiumDozens > best.standardDozens + best.premiumDozens)) best = candidate;
      }
    }
    return best;
  }

  function calculate(cart, promo, delivery, config) {
    const items = products.map(p => ({
      ...p,
      quantity: Math.min(
        120,
        Math.max(0, Math.floor(Number(cart[p.id]?.quantity) || 0))
      )
    })).filter(p => p.quantity);

    const empanadas = items
      .filter(p => p.category === 'empanada')
      .reduce((sum, p) => sum + p.quantity, 0);
    const premiumEmpanadas = items
      .filter(p => p.category === 'empanada' && p.price === config.premiumUnitPrice)
      .reduce((sum, p) => sum + p.quantity, 0);
    const standardEmpanadas = empanadas - premiumEmpanadas;

    const pizzas = items
      .filter(p => p.category === 'pizza')
      .reduce((sum, p) => sum + p.price * p.quantity, 0);

    const beverages = items
      .filter(p => p.category === 'bebida')
      .reduce((sum, p) => sum + p.price * p.quantity, 0);

    const promotions = items
      .filter(p => p.category === 'promotion')
      .reduce((sum, p) => sum + p.price * p.quantity, 0);

    const validPromos = ['half', 'dozen', 'premium-dozen'];

    const mode = validPromos.includes(promo)
      ? promo
      : empanadas >= 12
        ? 'dozen'
        : empanadas >= 6
          ? 'half'
          : 'units';

    const isHalf = mode === 'half';
    const promoTarget = isHalf ? 6 : 12;
    const promoIncomplete = promo === 'dozen'
      ? standardEmpanadas < 12
      : promo === 'premium-dozen'
        ? empanadas < 12 || premiumEmpanadas < 1
        : promo === 'half' && standardEmpanadas < 6;

    // Una promo elegida exige completar sus gustos; hasta entonces mostramos el mejor precio disponible.
    const priced = priceDozens(standardEmpanadas, premiumEmpanadas, config,
      promo === 'dozen' && !promoIncomplete ? 1 : 0,
      promo === 'premium-dozen' && !promoIncomplete ? 1 : 0);
    const { standardDozens, premiumDozens, halfDozens, extrasStandard, extrasPremium } = priced;
    const empanadaTotal = priced.total;
    const dozens = standardDozens + premiumDozens;
    const extras = extrasStandard + extrasPremium;

    const shipping = items.length && delivery === 'delivery'
      ? config.deliveryPrice
      : 0;

    return {
      items,
      empanadas,
      standardEmpanadas,
      premiumEmpanadas,
      pizzas,
      beverages,
      promotions,
      mode,
      promoTarget,
      promoIncomplete,
      halfDozens,
      dozens,
      standardDozens,
      premiumDozens,
      extras,
      extrasStandard,
      extrasPremium,
      empanadaTotal,
      shipping,
      quantity: items.reduce((n, p) => n + p.quantity, 0),
      subtotal: empanadaTotal + pizzas + beverages + promotions,
      total: empanadaTotal + pizzas + beverages + promotions + shipping
    };
  }

  function message(order, customer, config) {
    const lines = ['¡Hola, Punto Empanadas! 🥟', 'Quiero hacer este pedido:', ''];
    if (order.empanadas) {
      lines.push('*EMPANADAS*');
      order.items
        .filter(p => p.category === 'empanada')
        .forEach(p => lines.push(`• ${p.quantity} × ${p.name}`));
      if (order.halfDozens) {
        lines.push(`${order.halfDozens} × Media docena de gustos comunes: ${money(order.halfDozens * config.halfDozenPrice)}`);
      }
      if (order.standardDozens) lines.push(`${order.standardDozens} × Docena de gustos comunes: ${money(order.standardDozens * config.dozenPrice)}`);
      if (order.premiumDozens) lines.push(`${order.premiumDozens} × Docena con gustos especiales: ${money(order.premiumDozens * config.premiumDozenPrice)}`);
      if (order.extrasStandard) lines.push(`${order.extrasStandard} empanadas comunes por unidad: ${money(order.extrasStandard * config.unitPrice)}`);
      if (order.extrasPremium) lines.push(`${order.extrasPremium} empanadas especiales por unidad: ${money(order.extrasPremium * config.premiumUnitPrice)}`);
      lines.push(`Subtotal empanadas: ${money(order.empanadaTotal)}`, '');
    }
    if (order.pizzas) { lines.push('*PIZZAS*'); order.items.filter(p => p.category === 'pizza').forEach(p => lines.push(`• ${p.quantity} × ${p.name}: ${money(p.quantity * p.price)}`)); lines.push(''); }
    if (order.beverages) { lines.push('*BEBIDAS*'); order.items.filter(p => p.category === 'bebida').forEach(p => lines.push(`• ${p.quantity} × ${p.name}: ${money(p.quantity * p.price)}`)); lines.push(''); }
    if (order.promotions) { lines.push('*PROMOCIONES*'); order.items.filter(p => p.category === 'promotion').forEach(p => { lines.push(`• ${p.quantity} × ${p.name}: ${money(p.quantity * p.price)}`); lines.push(`  ${p.description}`); }); lines.push(''); }
    lines.push(`*Nombre:* ${customer.name}`, `*Entrega:* ${customer.delivery === 'delivery' ? 'Envío a domicilio' : 'Retiro en Córdoba 1390, esquina Honduras'}`);
    if (customer.delivery === 'delivery') lines.push(`*Dirección:* ${customer.address}`);
    lines.push(`*Pago:* ${customer.payment}`);
    if (customer.notes) lines.push(`*Aclaraciones:* ${customer.notes}`);
    lines.push('', `Subtotal: ${money(order.subtotal)}`, `Envío: ${order.shipping ? money(order.shipping) : 'Sin costo'}`, `*TOTAL: ${money(order.total)}*`, '', 'Aguardo confirmación de disponibilidad y tiempo de entrega. ¡Gracias!');
    return lines.join('\n');
  }
  root.PuntoOrder = { products, money, calculate, message };
})(typeof window === 'undefined' ? globalThis : window);
