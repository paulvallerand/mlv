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

  function initWeight() {
    var form = byId('tool-weight');
    if (!form) return;
    var shape = byId('weight-shape');
    var material = byId('weight-material');
    var qty = byId('weight-qty');
    var result = byId('weight-result');
    var started = false;
    var fields = {
      plate: ['length','width','thickness'],
      roundBar: ['length','diameter'],
      squareBar: ['length','side'],
      flatBar: ['length','width','thickness'],
      tubeRound: ['length','outerDiameter','wall'],
      tubeSquare: ['length','outerSide','wall'],
      angle: ['length','legA','legB','thicknessA']
    };

    function updateFields() {
      var active = fields[shape.value] || [];
      form.querySelectorAll('[data-weight-field]').forEach(function (el) {
        var on = active.indexOf(el.getAttribute('data-weight-field')) !== -1;
        el.hidden = !on;
        el.querySelectorAll('input').forEach(function (i) { i.disabled = !on; if (!on) i.value = ''; });
      });
    }
    function volMm3() {
      var L = parseNumber(byId('weight-length').value);
      var W = parseNumber(byId('weight-width').value);
      var T = parseNumber(byId('weight-thickness').value);
      var D = parseNumber(byId('weight-diameter').value);
      var S = parseNumber(byId('weight-side').value);
      var OD = parseNumber(byId('weight-outer-diameter').value);
      var OS = parseNumber(byId('weight-outer-side').value);
      var wall = parseNumber(byId('weight-wall').value);
      var legA = parseNumber(byId('weight-leg-a').value);
      var legB = parseNumber(byId('weight-leg-b').value);
      var tA = parseNumber(byId('weight-thickness-a').value);
      switch (shape.value) {
        case 'plate': case 'flatBar': if ([L,W,T].some(function(v){return !isFinite(v)||v<=0;})) return NaN; return L*W*T;
        case 'roundBar': if ([L,D].some(function(v){return !isFinite(v)||v<=0;})) return NaN; return Math.PI*Math.pow(D/2,2)*L;
        case 'squareBar': if ([L,S].some(function(v){return !isFinite(v)||v<=0;})) return NaN; return S*S*L;
        case 'tubeRound': if ([L,OD,wall].some(function(v){return !isFinite(v)||v<=0;}) || wall*2>=OD) return NaN; var ir=OD/2-wall; return Math.PI*(Math.pow(OD/2,2)-Math.pow(ir,2))*L;
        case 'tubeSquare': if ([L,OS,wall].some(function(v){return !isFinite(v)||v<=0;}) || wall*2>=OS) return NaN; var isd=OS-2*wall; return (OS*OS-isd*isd)*L;
        case 'angle': if ([L,legA,legB,tA].some(function(v){return !isFinite(v)||v<=0;}) || tA>legA || tA>legB) return NaN; return (legA*tA + (legB-tA)*tA)*L;
        default: return NaN;
      }
    }
    updateFields();
    shape.addEventListener('change', updateFields);
    form.addEventListener('focusin', function () { if (!started) { started = true; track('tool_start', { tool: 'weight' }); } });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var mat = data.materials[material.value];
      var q = parseNumber(qty.value);
      var vmm3 = volMm3();
      if (!mat || !isFinite(q) || q<=0 || !isFinite(vmm3) || vmm3<=0) {
        result.hidden = false;
        result.innerHTML = '<strong>Vérifiez les valeurs.</strong> Toutes les dimensions doivent être positives et cohérentes (ex. épaisseur de paroi < diamètre extérieur).';
        return;
      }
      var kgUnit = (vmm3 / 1e9) * mat.density;
      var kgTotal = kgUnit * q;
      var lbTotal = kgTotal * 2.2046226218;
      result.hidden = false;
      result.innerHTML = '<div class="mlv-tool__kpis">' +
        '<div class="mlv-tool__kpi"><span>Poids unitaire</span><strong>' + round(kgUnit,3) + ' kg</strong></div>' +
        '<div class="mlv-tool__kpi"><span>Poids total</span><strong>' + round(kgTotal,3) + ' kg</strong></div>' +
        '<div class="mlv-tool__kpi"><span>Total en livres</span><strong>' + round(lbTotal,2) + ' lb</strong></div>' +
        '<div class="mlv-tool__kpi"><span>Matériau</span><strong>' + mat.label + '</strong></div></div>' +
        '<div class="mlv-tool__disclaimer">Estimation basée sur la géométrie saisie et une densité indicative (' + mat.density + ' kg/m³). Les dimensions réelles, tolérances, nuances, revêtements et profils commerciaux peuvent modifier le poids réel.</div>';
      track('tool_calculate', { tool: 'weight', shape: shape.value, material: material.value, qty: q });
      track('tool_result', { tool: 'weight' });
    });
    form.addEventListener('reset', function () { setTimeout(function () { updateFields(); result.hidden = true; result.textContent=''; }, 0); });
  }

  function initCut() {
    var form = byId('tool-cut');
    if (!form) return;
    var mode = byId('cut-mode');
    var result = byId('cut-result');
    var started = false;
    function updateMode() {
      var isBar = mode.value === 'bar';
      form.querySelectorAll('[data-cut-mode="bar"]').forEach(function(el){ el.hidden=!isBar; el.querySelectorAll('input').forEach(function(i){i.disabled=!isBar; if(!isBar)i.value='';}); });
      form.querySelectorAll('[data-cut-mode="plate"]').forEach(function(el){ el.hidden=isBar; el.querySelectorAll('input').forEach(function(i){i.disabled=isBar; if(isBar)i.value='';}); });
    }
    updateMode();
    mode.addEventListener('change', updateMode);
    form.addEventListener('focusin', function () { if (!started) { started = true; track('tool_start', { tool: 'cut-optimizer' }); } });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var kerf = parseNumber(byId('cut-kerf').value) || 0;
      var qty = parseNumber(byId('cut-qty').value);
      if (!isFinite(qty) || qty<=0 || kerf<0) { result.hidden=false; result.innerHTML='<strong>Vérifiez les valeurs.</strong>'; return; }
      var html='';
      if (mode.value === 'bar') {
        var stockL = parseNumber(byId('cut-stock-length').value);
        var partL = parseNumber(byId('cut-part-length').value);
        if ([stockL,partL].some(function(v){return !isFinite(v)||v<=0;}) || partL>stockL) { result.hidden=false; result.innerHTML='<strong>Vérifiez les longueurs.</strong> La pièce doit être plus petite ou égale à la matière première.'; return; }
        var perBar = Math.floor((stockL + kerf) / (partL + kerf));
        if (perBar < 1) { result.hidden=false; result.innerHTML='<strong>La pièce ne rentre pas dans la barre avec ces paramètres.</strong>'; return; }
        var bars = Math.ceil(qty / perBar);
        var usedPerBar = perBar * partL + Math.max(0, perBar-1) * kerf;
        var wastePerBar = Math.max(0, stockL - usedPerBar);
        var totalStock = bars * stockL;
        var totalParts = qty * partL;
        var wastePct = totalStock > 0 ? ((totalStock - totalParts) / totalStock * 100) : 0;
        html = '<div class="mlv-tool__kpis"><div class="mlv-tool__kpi"><span>Barres nécessaires</span><strong>' + bars + '</strong></div><div class="mlv-tool__kpi"><span>Pièces / barre</span><strong>' + perBar + '</strong></div><div class="mlv-tool__kpi"><span>Chute / barre</span><strong>' + round(wastePerBar,2) + ' mm</strong></div><div class="mlv-tool__kpi"><span>Pertes estimées</span><strong>' + round(wastePct,1) + ' %</strong></div></div>';
      } else {
        var sL = parseNumber(byId('cut-stock-l').value), sW = parseNumber(byId('cut-stock-w').value);
        var pL = parseNumber(byId('cut-part-l').value), pW = parseNumber(byId('cut-part-w').value);
        if ([sL,sW,pL,pW].some(function(v){return !isFinite(v)||v<=0;})) { result.hidden=false; result.innerHTML='<strong>Vérifiez les dimensions.</strong>'; return; }
        function count(sw,sh,pw,ph){ return Math.floor((sw+kerf)/(pw+kerf)) * Math.floor((sh+kerf)/(ph+kerf)); }
        var c1 = count(sL,sW,pL,pW), c2 = count(sL,sW,pW,pL);
        var perPlate = Math.max(c1,c2);
        var rotated = c2 > c1;
        if (perPlate < 1) { result.hidden=false; result.innerHTML='<strong>La pièce ne rentre pas dans la plaque avec ces paramètres.</strong>'; return; }
        var plates = Math.ceil(qty / perPlate);
        var stockArea = plates * sL * sW;
        var partArea = qty * pL * pW;
        var wastePct2 = stockArea>0 ? ((stockArea-partArea)/stockArea*100) : 0;
        html = '<div class="mlv-tool__kpis"><div class="mlv-tool__kpi"><span>Plaques nécessaires</span><strong>' + plates + '</strong></div><div class="mlv-tool__kpi"><span>Pièces / plaque</span><strong>' + perPlate + '</strong></div><div class="mlv-tool__kpi"><span>Orientation</span><strong>' + (rotated?'Rotation optimale':'Normale') + '</strong></div><div class="mlv-tool__kpi"><span>Pertes estimées</span><strong>' + round(wastePct2,1) + ' %</strong></div></div>';
      }
      html += '<div class="mlv-tool__disclaimer">Estimation simple en disposition droite (guillotine/grille). Elle ne remplace pas un logiciel de nesting professionnel, ne tient pas compte des contraintes complexes de grain, de bridage, de formes irrégulières ou d’optimisation multi-formats.</div>';
      result.hidden = false;
      result.innerHTML = html;
      track('tool_calculate', { tool: 'cut-optimizer', mode: mode.value, qty: qty });
      track('tool_result', { tool: 'cut-optimizer' });
    });
    form.addEventListener('reset', function(){ setTimeout(function(){ updateMode(); result.hidden=true; result.textContent=''; },0); });
  }

  function initDowntime() {
    var form = byId('tool-downtime');
    if (!form) return;
    var result = byId('downtime-result');
    var started = false;
    form.addEventListener('focusin', function () { if (!started) { started = true; track('tool_start', { tool: 'downtime' }); } });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var hours = parseNumber(byId('down-hours').value);
      var prod = parseNumber(byId('down-prod-cost').value) || 0;
      var workers = parseNumber(byId('down-workers').value) || 0;
      var labor = parseNumber(byId('down-labor-cost').value) || 0;
      var other = parseNumber(byId('down-other-cost').value) || 0;
      if (!isFinite(hours) || hours <= 0) { result.hidden=false; result.innerHTML='<strong>Entrez une durée d’arrêt valide.</strong>'; return; }
      var lossProd = hours * prod;
      var lossLabor = hours * workers * labor;
      var total = lossProd + lossLabor + other;
      function fmt(n){ return n.toLocaleString('fr-CA',{minimumFractionDigits:2, maximumFractionDigits:2}); }
      result.hidden = false;
      result.innerHTML = '<div class="mlv-tool__kpis">' +
        '<div class="mlv-tool__kpi"><span>Coût total estimé</span><strong>' + fmt(total) + ' $</strong></div>' +
        '<div class="mlv-tool__kpi"><span>Production perdue</span><strong>' + fmt(lossProd) + ' $</strong></div>' +
        '<div class="mlv-tool__kpi"><span>Main-d’œuvre affectée</span><strong>' + fmt(lossLabor) + ' $</strong></div>' +
        '<div class="mlv-tool__kpi"><span>Autres coûts</span><strong>' + fmt(other) + ' $</strong></div></div>' +
        '<p><strong>Scénarios rapides :</strong> 4 h = ' + fmt((4*prod)+(4*workers*labor)+other) + ' $ · 8 h = ' + fmt((8*prod)+(8*workers*labor)+other) + ' $ · 24 h = ' + fmt((24*prod)+(24*workers*labor)+other) + ' $</p>' +
        '<div class="mlv-tool__cta"><a href="outil-estimateur-reparation-remplacement.html" class="theme-btn-1" data-track-cta="downtime-to-repair-replace">Comparer réparation vs remplacement</a></div>' +
        '<div class="mlv-tool__disclaimer">Estimation indicative. Séparez les coûts pour éviter le double comptage (ex. ne pas inclure la main-d’œuvre déjà comprise dans le coût horaire de production). Le coût réel dépend du contexte, des délais, de la sécurité et des impacts en aval.</div>';
      try { localStorage.setItem('mlv_downtime_hourly', String(prod + (workers*labor))); localStorage.setItem('mlv_downtime_hours', String(hours)); } catch(e){}
      track('tool_calculate', { tool: 'downtime', hours: hours });
      track('tool_result', { tool: 'downtime' });
    });
    form.addEventListener('reset', function(){ setTimeout(function(){ result.hidden=true; result.textContent=''; },0); });
  }

  function initRepairReplace() {
    var form = byId('tool-repair-replace');
    if (!form) return;
    var result = byId('repair-replace-result');
    var started = false;
    try {
      var h = localStorage.getItem('mlv_downtime_hourly'); var dh = localStorage.getItem('mlv_downtime_hours');
      if (h && byId('rr-downtime-cost') && !byId('rr-downtime-cost').value) byId('rr-downtime-cost').value = round(parseNumber(h),2);
      if (dh && byId('rr-repair-downtime') && !byId('rr-repair-downtime').value) byId('rr-repair-downtime').value = round(parseNumber(dh),2);
    } catch(e){}
    form.addEventListener('focusin', function () { if (!started) { started = true; track('tool_start', { tool: 'repair-replace' }); } });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var repairCost = parseNumber(byId('rr-repair-cost').value) || 0;
      var replaceCost = parseNumber(byId('rr-replace-cost').value) || 0;
      var installCost = parseNumber(byId('rr-install-cost').value) || 0;
      var downHourly = parseNumber(byId('rr-downtime-cost').value) || 0;
      var repairDownH = parseNumber(byId('rr-repair-downtime').value) || 0;
      var replaceDownH = parseNumber(byId('rr-replace-downtime').value) || 0;
      var repairLife = parseNumber(byId('rr-repair-life').value) || 0;
      var replaceLife = parseNumber(byId('rr-replace-life').value) || 0;
      if (repairCost < 0 || replaceCost < 0) { result.hidden=false; result.innerHTML='<strong>Vérifiez les coûts.</strong>'; return; }
      var repairTotal = repairCost + (downHourly * repairDownH);
      var replaceTotal = replaceCost + installCost + (downHourly * replaceDownH);
      var diff = Math.abs(repairTotal - replaceTotal);
      function fmt(n){ return n.toLocaleString('fr-CA',{minimumFractionDigits:2, maximumFractionDigits:2}); }
      var cheaper = repairTotal === replaceTotal ? 'Coûts estimés similaires' : (repairTotal < replaceTotal ? 'Réparation estimée moins coûteuse à court terme' : 'Remplacement estimé moins coûteux à court terme');
      var annualRepair = repairLife > 0 ? (repairTotal / repairLife) : NaN;
      var annualReplace = replaceLife > 0 ? (replaceTotal / replaceLife) : NaN;
      var lifeNote = '';
      if (isFinite(annualRepair) && isFinite(annualReplace)) {
        lifeNote = '<p><strong>Coût annualisé indicatif :</strong> réparation ' + fmt(annualRepair) + ' $/an · remplacement ' + fmt(annualReplace) + ' $/an (selon durées de vie saisies).</p>';
      }
      result.hidden = false;
      result.innerHTML = '<div class="mlv-tool__kpis">' +
        '<div class="mlv-tool__kpi"><span>Total réparation estimé</span><strong>' + fmt(repairTotal) + ' $</strong></div>' +
        '<div class="mlv-tool__kpi"><span>Total remplacement estimé</span><strong>' + fmt(replaceTotal) + ' $</strong></div>' +
        '<div class="mlv-tool__kpi"><span>Écart</span><strong>' + fmt(diff) + ' $</strong></div>' +
        '<div class="mlv-tool__kpi"><span>Indication</span><strong style="font-size:1rem;line-height:1.3">' + cheaper + '</strong></div></div>' +
        lifeNote +
        '<div class="mlv-tool__disclaimer"><strong>Important :</strong> estimation indicative seulement. Cet outil ne conclut pas sur la sécurité, la conformité, la réparabilité réelle ou la cause racine. Une inspection par une personne compétente est requise avant décision, surtout si l’équipement présente un risque.</div>';
      track('tool_calculate', { tool: 'repair-replace', cheaper: cheaper });
      track('tool_result', { tool: 'repair-replace' });
    });
    form.addEventListener('reset', function(){ setTimeout(function(){ result.hidden=true; result.textContent=''; },0); });
  }

  function prefillLeadForms() {
    var params;
    try { params = new URLSearchParams(window.location.search); } catch(e) { return; }
    if (!params || !params.toString()) return;
    var map = {
      type: ['mlv-type','mlv-maint-type'],
      description: ['mlv-description','mlv-maint-desc','mlv-repair-desc'],
      materiau: ['mlv-material'],
      dimensions: ['mlv-dimensions'],
      quantite: ['mlv-qty'],
      echeancier: ['mlv-deadline','mlv-maint-availability'],
      equipement: ['mlv-equip','mlv-maint-equip']
    };
    Object.keys(map).forEach(function(k){
      var v = params.get(k);
      if (!v) return;
      map[k].forEach(function(id){ var el = byId(id); if (el && !el.value) el.value = v; });
    });
    var note = document.querySelector('[data-prefill-note]');
    if (note) note.hidden = false;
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
  initWeight();
  initCut();
  initDowntime();
  initRepairReplace();
  prefillLeadForms();
})();
