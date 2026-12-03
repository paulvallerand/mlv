(function () {
  'use strict';

  var data = {
    materials: {
      acier: { label: 'Acier', density: 7850 },
      inox: { label: 'Inox', density: 8000 },
      aluminium: { label: 'Aluminium', density: 2700 }
    },
    sheetGauge: {
      acier: [
        { gauge: '10', mm: 3.416 },
        { gauge: '11', mm: 3.048 },
        { gauge: '12', mm: 2.657 },
        { gauge: '14', mm: 1.897 },
        { gauge: '16', mm: 1.519 },
        { gauge: '18', mm: 1.214 },
        { gauge: '20', mm: 0.912 }
      ],
      inox: [
        { gauge: '10', mm: 3.571 },
        { gauge: '11', mm: 3.175 },
        { gauge: '12', mm: 2.779 },
        { gauge: '14', mm: 1.984 },
        { gauge: '16', mm: 1.588 },
        { gauge: '18', mm: 1.27 },
        { gauge: '20', mm: 0.953 }
      ],
      aluminium: [
        { gauge: '10', mm: 2.588 },
        { gauge: '11', mm: 2.304 },
        { gauge: '12', mm: 2.052 },
        { gauge: '14', mm: 1.628 },
        { gauge: '16', mm: 1.29 },
        { gauge: '18', mm: 1.024 },
        { gauge: '20', mm: 0.812 }
      ]
    }
  };

  function track(name, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, Object.assign({ transport_type: 'beacon' }, params || {}));
    }
  }

  function round(value, decimals) {
    var factor = Math.pow(10, decimals || 2);
    return Math.round((Number(value) + Number.EPSILON) * factor) / factor;
  }

  function parseNumber(value) {
    if (typeof value !== 'string') value = String(value == null ? '' : value);
    var normalized = value.replace(',', '.').trim();
    if (!normalized) return NaN;
    var n = Number(normalized);
    return Number.isFinite(n) ? n : NaN;
  }

  function byId(id) { return document.getElementById(id); }

  function initInchMm() {
    var form = byId('tool-inch-mm');
    if (!form) return;
    var inch = byId('inch-value');
    var mm = byId('mm-value');
    var fraction = byId('fraction-value');
    var result = byId('inch-mm-result');
    var started = false;

    function markStart() { if (!started) { started = true; track('tool_start', { tool: 'inch-mm' }); } }
    [inch, mm, fraction].forEach(function (el) { el.addEventListener('focus', markStart); });

    byId('inch-to-mm').addEventListener('click', function () {
      var v = parseNumber(inch.value);
      if (!Number.isFinite(v)) return;
      mm.value = round(v * 25.4, 3);
      result.hidden = false;
      result.innerHTML = '<strong>Résultat :</strong> ' + round(v, 4) + ' po = ' + round(v * 25.4, 3) + ' mm';
      track('tool_calculate', { tool: 'inch-mm', direction: 'inch_to_mm' });
      track('tool_result', { tool: 'inch-mm' });
    });

    byId('mm-to-inch').addEventListener('click', function () {
      var v = parseNumber(mm.value);
      if (!Number.isFinite(v)) return;
      inch.value = round(v / 25.4, 4);
      result.hidden = false;
      result.innerHTML = '<strong>Résultat :</strong> ' + round(v, 3) + ' mm = ' + round(v / 25.4, 4) + ' po';
      track('tool_calculate', { tool: 'inch-mm', direction: 'mm_to_inch' });
      track('tool_result', { tool: 'inch-mm' });
    });

    fraction.addEventListener('change', function () {
      var v = parseNumber(fraction.value);
      if (!Number.isFinite(v)) return;
      inch.value = round(v, 4);
      mm.value = round(v * 25.4, 3);
      result.hidden = false;
      result.innerHTML = '<strong>Résultat :</strong> ' + fraction.options[fraction.selectedIndex].text + ' = ' + round(v * 25.4, 3) + ' mm';
      track('tool_calculate', { tool: 'inch-mm', direction: 'fraction' });
      track('tool_result', { tool: 'inch-mm' });
    });

    form.addEventListener('reset', function () { setTimeout(function () { result.hidden = true; result.textContent = ''; }, 0); });
  }

  function initGauge() {
    var form = byId('tool-gauge-mm');
    if (!form) return;
    var material = byId('gauge-material');
    var gauge = byId('gauge-value');
    var result = byId('gauge-result');
    var started = false;

    function fillGauges() {
      var rows = data.sheetGauge[material.value] || [];
      gauge.innerHTML = '<option value="">Choisir une jauge</option>' + rows.map(function (r) {
        return '<option value="' + r.gauge + '">' + r.gauge + ' ga</option>';
      }).join('');
    }

    fillGauges();
    material.addEventListener('change', fillGauges);
    form.addEventListener('focusin', function () { if (!started) { started = true; track('tool_start', { tool: 'gauge-mm' }); } });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var rows = data.sheetGauge[material.value] || [];
      var match = rows.find(function (r) { return r.gauge === gauge.value; });
      if (!match) return;
      result.hidden = false;
      result.innerHTML = '<strong>Résultat :</strong> ' + data.materials[material.value].label + ', jauge ' + match.gauge + ' = ' + round(match.mm, 3) + ' mm' +
        '<div class="mlv-tool__disclaimer">Référence indicative. Les épaisseurs de jauge varient selon le matériau et la table/norme utilisée. Validez l\'épaisseur réelle avant commande ou fabrication.</div>';
      track('tool_calculate', { tool: 'gauge-mm', material: material.value, gauge: match.gauge });
      track('tool_result', { tool: 'gauge-mm' });
    });
    form.addEventListener('reset', function () { setTimeout(function () { fillGauges(); result.hidden = true; result.textContent = ''; }, 0); });
  }

  function initUnits() {
    var form = byId('tool-units');
    if (!form) return;
    var category = byId('unit-category');
    var valueEl = byId('unit-value');
    var fromEl = byId('unit-from');
    var toEl = byId('unit-to');
    var result = byId('unit-result');
    var started = false;

    var units = {
      pression: { label: 'Pression', units: { psi: { label: 'PSI', toBase: function (v) { return v * 6.8947572932; }, fromBase: function (v) { return v / 6.8947572932; } }, bar: { label: 'bar', toBase: function (v) { return v * 100; }, fromBase: function (v) { return v / 100; } }, kpa: { label: 'kPa', toBase: function (v) { return v; }, fromBase: function (v) { return v; } } } },
      couple: { label: 'Couple', units: { lbpi: { label: 'lb-pi', toBase: function (v) { return v * 1.3558179483; }, fromBase: function (v) { return v / 1.3558179483; } }, nm: { label: 'N·m', toBase: function (v) { return v; }, fromBase: function (v) { return v; } } } },
      temperature: { label: 'Température', units: { f: { label: '°F', toBase: function (v) { return (v - 32) * 5 / 9; }, fromBase: function (v) { return (v * 9 / 5) + 32; } }, c: { label: '°C', toBase: function (v) { return v; }, fromBase: function (v) { return v; } } } },
      masse: { label: 'Masse', units: { kg: { label: 'kg', toBase: function (v) { return v; }, fromBase: function (v) { return v; } }, lb: { label: 'lb', toBase: function (v) { return v * 0.45359237; }, fromBase: function (v) { return v / 0.45359237; } } } },
      volume: { label: 'Volume', units: { po3: { label: 'po³', toBase: function (v) { return v * 16.387064; }, fromBase: function (v) { return v / 16.387064; } }, cm3: { label: 'cm³', toBase: function (v) { return v; }, fromBase: function (v) { return v; } } } },
      longueur: { label: 'Longueur', units: { ft: { label: 'pi', toBase: function (v) { return v * 0.3048; }, fromBase: function (v) { return v / 0.3048; } }, m: { label: 'm', toBase: function (v) { return v; }, fromBase: function (v) { return v; } } } },
      surface: { label: 'Surface', units: { ft2: { label: 'pi²', toBase: function (v) { return v * 0.09290304; }, fromBase: function (v) { return v / 0.09290304; } }, m2: { label: 'm²', toBase: function (v) { return v; }, fromBase: function (v) { return v; } } } }
    };

    function fillUnits() {
      var cat = units[category.value];
      var keys = Object.keys(cat.units);
      fromEl.innerHTML = keys.map(function (k) { return '<option value="' + k + '">' + cat.units[k].label + '</option>'; }).join('');
      toEl.innerHTML = keys.map(function (k) { return '<option value="' + k + '">' + cat.units[k].label + '</option>'; }).join('');
      if (keys.length > 1) toEl.selectedIndex = 1;
    }

    fillUnits();
    category.addEventListener('change', fillUnits);
    form.addEventListener('focusin', function () { if (!started) { started = true; track('tool_start', { tool: 'units' }); } });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var cat = units[category.value];
      var from = cat.units[fromEl.value];
      var to = cat.units[toEl.value];
      var v = parseNumber(valueEl.value);
      if (!from || !to || !Number.isFinite(v)) return;
      var base = from.toBase(v);
      var out = to.fromBase(base);
      result.hidden = false;
      result.innerHTML = '<strong>Résultat :</strong> ' + round(v, 4) + ' ' + from.label + ' = ' + round(out, 4) + ' ' + to.label +
        '<div class="mlv-tool__disclaimer">Conversion indicative basée sur des formules standard. Validez les valeurs critiques avec les spécifications du fabricant ou un spécialiste.</div>';
      track('tool_calculate', { tool: 'units', category: category.value, from: fromEl.value, to: toEl.value });
      track('tool_result', { tool: 'units' });
    });
    form.addEventListener('reset', function () { setTimeout(function () { fillUnits(); result.hidden = true; result.textContent = ''; }, 0); });
  }

  document.addEventListener('click', function (e) {
    var link = e.target.closest('[data-track-cta]');
    if (!link) return;
    track('cta_quote_click', { tool: link.getAttribute('data-track-cta'), href: link.getAttribute('href') || '' });
  });

  document.addEventListener('submit', function (e) {
    var form = e.target;
    if (!form || !form.getAttribute) return;
    var action = form.getAttribute('action') || '';
    if (action.indexOf('formspree.io') !== -1) {
      track('lead_submit', { form: form.id || 'unknown' });
    }
  });

  initInchMm();
  initGauge();
  initUnits();
})();
