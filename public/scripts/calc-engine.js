(function() {
  var form = document.getElementById('calc-form');
  var calcBtn = document.getElementById('calc-btn');
  var resetBtn = document.getElementById('reset-btn');
  var resultDiv = document.getElementById('result');
  var resultEmpty = document.getElementById('result-empty');
  var resultWrapper = document.getElementById('result-wrapper');
  var errorDiv = document.getElementById('calc-error');
  var copyResultBtn = document.getElementById('copy-result-btn');
  var shareBtn = document.getElementById('share-btn');
  var ruleId = form ? form.getAttribute('data-rule-id') : '';
  var currencyCode = form ? form.getAttribute('data-country-currency') || 'USD' : 'USD';

  var currencySymbols = {
    USD: '$', INR: '₹', HKD: 'HK$', SGD: 'S$', IDR: 'Rp',
    MYR: 'RM', NZD: 'NZ$', PKR: 'Rs', PHP: '₱', GBP: '£'
  };

  function getInput(id) {
    var el = document.getElementById(id);
    if (!el) return null;
    if (el.type === 'number') return parseFloat(el.value) || 0;
    return el.value;
  }

  function fmt(num, dec) {
    if (dec === undefined) dec = 2;
    return num.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }

  function fmtCurrency(num, code) {
    var sym = currencySymbols[code] || '$';
    var dec = (code === 'IDR' || code === 'PKR' || code === 'INR') ? 0 : 2;
    return sym + fmt(num, dec);
  }

  function setOutput(id, value, format) {
    var el = document.getElementById('result-' + id);
    if (!el) return;
    if (format === 'currency') el.textContent = fmtCurrency(value, currencyCode);
    else if (format === 'percentage') el.textContent = value.toFixed(1) + '%';
    else el.textContent = fmt(value, 0);
  }

  function pTax(income, brackets) {
    var tax = 0, prev = 0;
    for (var i = 0; i < brackets.length; i++) {
      var lim = brackets[i][0], r = brackets[i][1];
      if (income > prev) {
        var taxable = Math.min(income, lim) - prev;
        tax += taxable * r;
      }
      prev = lim;
    }
    return tax;
  }

  function mRate(income, brackets) {
    if (income <= 0) return brackets.length ? brackets[0][1] * 100 : 0;
    for (var i = 0; i < brackets.length; i++) {
      if (income <= brackets[i][0]) return brackets[i][1] * 100;
    }
    return brackets.length ? brackets[brackets.length - 1][1] * 100 : 0;
  }

  function getUSBrackets(status, year) {
    if (year >= 2026) {
      if (status === 'married_joint') return [[24800,0.10],[100800,0.12],[211400,0.22],[403550,0.24],[512450,0.32],[768700,0.35],[100000000,0.37]];
      if (status === 'head_of_household') return [[17700,0.10],[67450,0.12],[105700,0.22],[201750,0.24],[256200,0.32],[640600,0.35],[100000000,0.37]];
      if (status === 'married_separate') return [[12400,0.10],[50400,0.12],[105700,0.22],[201775,0.24],[256225,0.32],[384350,0.35],[100000000,0.37]];
      return [[12400,0.10],[50400,0.12],[105700,0.22],[201775,0.24],[256225,0.32],[640600,0.35],[100000000,0.37]];
    }
    if (year >= 2025) {
      if (status === 'married_joint') return [[23850,0.10],[96950,0.12],[206700,0.22],[394600,0.24],[501050,0.32],[751600,0.35],[100000000,0.37]];
      if (status === 'head_of_household') return [[17000,0.10],[64850,0.12],[103350,0.22],[197300,0.24],[250500,0.32],[626350,0.35],[100000000,0.37]];
      if (status === 'married_separate') return [[11925,0.10],[48475,0.12],[103350,0.22],[197300,0.24],[250525,0.32],[375800,0.35],[100000000,0.37]];
      return [[11925,0.10],[48475,0.12],[103350,0.22],[197300,0.24],[250525,0.32],[626350,0.35],[100000000,0.37]];
    }
    if (status === 'married_joint') return [[23200,0.10],[94300,0.12],[201050,0.22],[383900,0.24],[487450,0.32],[731200,0.35],[100000000,0.37]];
    if (status === 'head_of_household') return [[16550,0.10],[63100,0.12],[100500,0.22],[191950,0.24],[243700,0.32],[609350,0.35],[100000000,0.37]];
    if (status === 'married_separate') return [[11600,0.10],[47150,0.12],[100525,0.22],[191950,0.24],[243725,0.32],[365600,0.35],[100000000,0.37]];
    return [[11600,0.10],[47150,0.12],[100525,0.22],[191950,0.24],[243725,0.32],[609350,0.35],[100000000,0.37]];
  }

  function getUSStandardDeduction(status, year) {
    if (year >= 2026) {
      if (status === 'married_joint') return 32200;
      if (status === 'head_of_household') return 24150;
      return 16100;
    }
    if (year >= 2025) {
      if (status === 'married_joint') return 31500;
      if (status === 'head_of_household') return 23625;
      return 15750;
    }
    if (status === 'married_joint') return 29200;
    if (status === 'head_of_household') return 21900;
    return 14600;
  }

  function showError() {
    if (errorDiv) errorDiv.classList.remove('hidden');
    if (resultDiv) resultDiv.classList.add('hidden');
    if (resultEmpty) resultEmpty.style.display = 'flex';
  }

  function hideError() {
    if (errorDiv) errorDiv.classList.add('hidden');
  }

  function showResults(shouldScroll) {
    if (resultDiv) resultDiv.classList.remove('hidden');
    if (resultEmpty) resultEmpty.style.display = 'none';
    if (errorDiv) errorDiv.classList.add('hidden');
    updatePremiumDashboard(shouldScroll);
  }

  function updatePremiumDashboard(shouldScroll) {
    var wrapper = document.getElementById('premium-dashboard-wrapper');
    var container = document.getElementById('premium-dashboard-container');
    if (!wrapper || !container) return;

    var tr = window.finsivaT || function(k) { return k; };
    var sym = currencySymbols[currencyCode] || '$';

    function getVal(id) {
      var el = document.getElementById('result-' + id);
      if (!el) return null;
      return el.textContent.trim();
    }

    function parseNum(text) {
      if (!text) return 0;
      return parseFloat(text.replace(/[^0-9.-]/g, '')) || 0;
    }

    var grossText = getVal('grossIncome') || getVal('totalIncome') || getVal('annualIncome') || getVal('totalAmount') || getVal('grossAmount') || '';
    var taxText = getVal('totalTax') || getVal('incomeTax') || getVal('federalTax') || getVal('profitsTax') || getVal('capitalGainsTax') || getVal('salariesTax') || getVal('propertyTax') || getVal('stampDuty') || getVal('totalFICA') || getVal('niContributions') || getVal('estateTax') || getVal('vehicleTax') || getVal('tokenTax') || getVal('transferFee') || getVal('tdsAmount') || getVal('taxAmount') || getVal('gstAmount') || getVal('vatAmount') || getVal('firstRegistrationTax') || getVal('corporateTax') || getVal('seTax') || getVal('annualBiKTax') || getVal('totalAnnualVED') || '';
    var netText = getVal('takeHomePay') || getVal('afterTaxIncome') || getVal('afterTaxGain') || getVal('netAmount') || '';
    var effectiveText = getVal('effectiveRate') || '';

    var gross = parseNum(grossText);
    var tax = parseNum(taxText);
    var net = parseNum(netText);

    if (net === 0 && gross > 0 && tax > 0) {
      net = Math.max(0, gross - tax);
    } else if (gross === 0 && net > 0 && tax > 0) {
      gross = net + tax;
    }

    var totalVal = (gross > 0) ? gross : (net + tax);
    var netPct = totalVal > 0 ? ((net / totalVal) * 100) : (tax > 0 ? 0 : 100);
    var taxPct = totalVal > 0 ? ((tax / totalVal) * 100) : (tax > 0 ? 100 : 0);

    var barNet = document.getElementById('visual-bar-net');
    var barTax = document.getElementById('visual-bar-tax');
    var textNet = document.getElementById('visual-net-text');
    var textTax = document.getElementById('visual-tax-text');
    var pctBadge = document.getElementById('visual-tax-percentage');
    var vbCard = document.getElementById('visual-breakdown-card');

    if (vbCard) {
      vbCard.classList.toggle('hidden', totalVal <= 0);
    }
    if (barNet && barTax && totalVal > 0) {
      barNet.style.width = Math.min(100, Math.max(0, netPct)).toFixed(1) + '%';
      barTax.style.width = Math.min(100, Math.max(0, taxPct)).toFixed(1) + '%';
      if (textNet) textNet.textContent = fmtCurrency(net, currencyCode);
      if (textTax) textTax.textContent = fmtCurrency(tax, currencyCode);
      if (pctBadge) pctBadge.textContent = taxPct.toFixed(1) + '% ' + tr('wb.tax_suffix');
    }

    // Populate JellyKit-style Amber Hero Card + Footer Status
    var heroLabelEl = document.getElementById('wb-hero-label');
    var heroValueEl = document.getElementById('wb-hero-value');
    var heroSubEl = document.getElementById('wb-hero-sub');
    var footerStatusEl = document.getElementById('wb-footer-status');

    var primaryLabel = tr('wb.take_home');
    var primaryValue = netText;
    if (!primaryValue || net === 0) {
      var firstEl = resultDiv ? resultDiv.querySelector('[id^="result-totalTax"], [id^="result-incomeTax"], [id^="result-stampDuty"], [id^="result-propertyTax"], [id^="result-vatAmount"], [id^="result-gstAmount"], [id^="result-totalAmount"], [id^="result-"]') : null;
      if (firstEl) {
        primaryLabel = firstEl.getAttribute('data-output-label') || tr('wb.live_tax_results');
        primaryValue = firstEl.textContent.trim();
      }
    } else {
      var netEl = resultDiv ? resultDiv.querySelector('[id="result-takeHomePay"], [id="result-afterTaxIncome"], [id="result-afterTaxGain"], [id="result-netAmount"]') : null;
      if (netEl && netEl.getAttribute('data-output-label')) {
        primaryLabel = netEl.getAttribute('data-output-label');
      }
    }

    if (heroLabelEl) heroLabelEl.textContent = primaryLabel;
    if (heroValueEl) heroValueEl.textContent = primaryValue || fmtCurrency(0, currencyCode);
    if (heroSubEl) {
      var parts = [];
      if (taxText && tax > 0) parts.push(tr('wb.tax_label') + ' ' + taxText);
      if (effectiveText && effectiveText !== '0%') parts.push(effectiveText + ' ' + tr('wb.term_eff_rate').toLowerCase());
      else if (totalVal > 0 && net > 0) parts.push(netPct.toFixed(1) + '% ' + tr('wb.net_word').toLowerCase());
      heroSubEl.textContent = parts.join(' · ');
    }
    if (footerStatusEl) {
      footerStatusEl.textContent = primaryLabel + ': ' + (primaryValue || fmtCurrency(0, currencyCode));
    }

    // Build clean Calculation Breakdown Ledger Table (matching JellyKit & AsliTools)
    var ledgerRows = '';
    if (resultDiv) {
      var outEls = resultDiv.querySelectorAll('[id^="result-"]');
      outEls.forEach(function(el) {
        var valText = el.textContent.trim();
        var labelText = el.getAttribute('data-output-label') || el.id.replace('result-', '');
        if (!valText) return;
        var isPct = valText.indexOf('%') >= 0;
        var rawVal = parseNum(valText);
        var monthlyStr = !isPct && rawVal > 0 ? fmtCurrency(rawVal / 12, currencyCode) : '—';
        ledgerRows += '<tr class="hover:bg-canvas-soft/60 dark:hover:bg-overlay-light/20">' +
          '<td class="px-3.5 py-2 text-xs font-medium text-ink dark:text-on-primary">' + labelText + '</td>' +
          '<td class="px-3.5 py-2 text-xs font-bold tabular-nums text-right text-ink dark:text-on-primary whitespace-nowrap">' + valText + '</td>' +
          '<td class="px-3.5 py-2 text-xs tabular-nums text-right text-muted whitespace-nowrap">' + monthlyStr + '</td>' +
        '</tr>';
      });
    }

    if (ledgerRows) {
      container.innerHTML = '<table class="min-w-full text-xs">' +
        '<thead class="bg-canvas-soft/60 dark:bg-canvas text-[11px] font-semibold uppercase tracking-wider text-muted border-b border-hairline dark:border-overlay-light">' +
          '<tr><th class="px-3.5 py-2 text-left">' + tr('wb.item') + '</th><th class="px-3.5 py-2 text-right">' + tr('wb.annual_view') + '</th><th class="px-3.5 py-2 text-right">' + tr('wb.monthly') + '</th></tr>' +
        '</thead>' +
        '<tbody class="divide-y divide-hairline dark:divide-overlay-light">' + ledgerRows + '</tbody>' +
      '</table>';
      wrapper.classList.remove('hidden');
    } else {
      wrapper.classList.add('hidden');
    }

    var analyticsContainer = document.getElementById('wb-analytics-container');
    if (analyticsContainer) {
      var analyticsHtml = '';
      if (tax > 0 && net > 0) {
        var chartSvg = buildDonutChart(tax, net, sym);
        analyticsHtml = '<div>' +
          '<h3 class="text-sm font-bold text-ink dark:text-on-primary mb-3">' + tr('wb.visual_breakdown') + '</h3>' +
          '<div class="chart-container" role="img" aria-label="' + tr('wb.visual_breakdown') + '">' + chartSvg + '</div>' +
        '</div>';
      }
      analyticsContainer.innerHTML = analyticsHtml || '<p class="text-xs text-muted">' + tr('wb.analytics_zero') + '</p>';
    }

    if (shouldScroll && resultWrapper && window.innerWidth < 1024) {
      var isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      resultWrapper.scrollIntoView({ behavior: isReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function buildDonutChart(tax, net, sym) {
    var tr = window.finsivaT || function(k) { return k; };
    var total = tax + net;
    if (total <= 0) return '';
    var taxPct = (tax / total) * 100;
    var netPct = (net / total) * 100;
    var taxDeg = Math.min(359.9, (tax / total) * 360);
    var netDeg = Math.min(359.9, (net / total) * 360);

    function polar(cx, cy, r, angle) {
      var rad = ((angle - 90) * Math.PI) / 180;
      return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
    }

    function arcCmd(cx, cy, r, startAngle, endAngle, sweep) {
      var endPoint = polar(cx, cy, r, endAngle);
      var large = Math.abs(endAngle - startAngle) <= 180 ? '0' : '1';
      return 'A' + r + ' ' + r + ' 0 ' + large + ' ' + sweep + ' ' + endPoint.x + ' ' + endPoint.y;
    }

    function donutSegment(cx, cy, R, r, startAngle, endAngle) {
      var outerStart = polar(cx, cy, R, startAngle);
      var outerEnd = polar(cx, cy, R, endAngle);
      var innerEnd = polar(cx, cy, r, endAngle);
      var innerStart = polar(cx, cy, r, startAngle);
      return 'M' + outerStart.x + ' ' + outerStart.y +
             arcCmd(cx, cy, R, startAngle, endAngle, 1) +
             'L' + innerEnd.x + ' ' + innerEnd.y +
             arcCmd(cx, cy, r, endAngle, startAngle, 0) +
             'Z';
    }

    var size = 200, cx = 100, cy = 100, R = 80, r = 50;
    var taxPath = taxDeg > 0 ? donutSegment(cx, cy, R, r, 0, taxDeg) : '';
    var netPath = netDeg > 0 ? donutSegment(cx, cy, R, r, taxDeg, taxDeg + netDeg) : '';
    var centerCircle = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="var(--color-canvas, #ffffff)" />';

    return '<svg viewBox="0 0 ' + size + ' ' + size + '" class="chart-donut" aria-hidden="true">' +
      (taxPath ? '<path d="' + taxPath + '" fill="#e6b984" />' : '') +
      (netPath ? '<path d="' + netPath + '" fill="#1c1917" />' : '') +
      centerCircle +
      '<text x="' + cx + '" y="' + (cy - 8) + '" text-anchor="middle" class="chart-center-text chart-center-label">' + tr('wb.total_center') + '</text>' +
      '<text x="' + cx + '" y="' + (cy + 14) + '" text-anchor="middle" class="chart-center-text chart-center-value">' + sym + total.toLocaleString('en-US', {maximumFractionDigits: 0}) + '</text>' +
    '</svg>' +
    '<div class="chart-legend" role="list">' +
      '<div class="chart-legend-item" role="listitem"><span class="chart-legend-color" style="background-color: #e6b984" aria-hidden="true"></span><span class="chart-legend-label">' + tr('wb.tax_suffix') + '</span><span class="chart-legend-value">' + sym + tax.toLocaleString('en-US', {maximumFractionDigits: 0}) + ' (' + taxPct.toFixed(1) + '%)</span></div>' +
      '<div class="chart-legend-item" role="listitem"><span class="chart-legend-color" style="background-color: #1c1917" aria-hidden="true"></span><span class="chart-legend-label">' + tr('wb.take_home') + '</span><span class="chart-legend-value">' + sym + net.toLocaleString('en-US', {maximumFractionDigits: 0}) + ' (' + netPct.toFixed(1) + '%)</span></div>' +
    '</div>';
  }

  function buildInsights(gross, tax, net, effective, sym, ruleId) {
    if (gross <= 0) return '';
    var tr = window.finsivaT || function(k) { return k; };
    var taxPct = gross > 0 ? (tax / gross) * 100 : 0;
    var netPct = gross > 0 ? (net / gross) * 100 : 0;
    var insights = [];

    if (taxPct > 0) {
      insights.push({ text: tr('wb.insight_tax_share', { pct: taxPct.toFixed(1) }), type: 'info' });
    }
    if (netPct > 50) {
      insights.push({ text: tr('wb.insight_majority_net', { pct: netPct.toFixed(1) }), type: 'success' });
    } else if (netPct <= 50 && netPct > 0) {
      insights.push({ text: tr('wb.insight_tax_majority', { pct: (100 - netPct).toFixed(1) }), type: 'warning' });
    }
    if (effective > 0 && effective < 15) {
      insights.push({ text: tr('wb.insight_eff_low', { pct: effective.toFixed(1) }), type: 'success' });
    } else if (effective >= 15 && effective < 30) {
      insights.push({ text: tr('wb.insight_eff_mid', { pct: effective.toFixed(1) }), type: 'info' });
    } else if (effective >= 30) {
      insights.push({ text: tr('wb.insight_eff_high', { pct: effective.toFixed(1) }), type: 'warning' });
    }
    if (tax > 0 && net > 0) {
      insights.push({ text: tr('wb.insight_per_1000', { sym: sym, amt: (taxPct * 10).toFixed(0) }), type: 'info' });
    }
    if (gross > 0 && tax === 0) {
      insights.push({ text: tr('wb.insight_zero_tax'), type: 'success' });
    }
    insights = insights.slice(0, 3);

    var items = insights.map(function(ins) {
      var iconSvg = '';
      if (ins.type === 'success') iconSvg = '<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>';
      else if (ins.type === 'warning') iconSvg = '<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.774-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"/></svg>';
      else iconSvg = '<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>';
      return '<div class="insight-card insight-card--' + ins.type + '" role="listitem">' +
        '<div class="insight-icon" aria-hidden="true">' + iconSvg + '</div>' +
        '<p class="insight-text">' + ins.text + '</p>' +
      '</div>';
    }).join('');

    return '<div class="insights-container" role="region" aria-label="' + tr('wb.key_insights') + '">' +
      '<h3 class="insights-title">' + tr('wb.key_insights') + '</h3>' +
      '<div class="insights-list">' + items + '</div>' +
    '</div>';
  }

  function buildTaxExplainer(ruleId) {
    var tr = window.finsivaT || function(k) { return k; };
    var terms = [];
    var isIncomeTax = ruleId.indexOf('income-tax') >= 0 || ruleId.indexOf('salaries-tax') >= 0 || ruleId.indexOf('payroll-tax') >= 0 || ruleId.indexOf('fica') >= 0 || ruleId.indexOf('national-insurance') >= 0;
    var isVatGst = ruleId.indexOf('gst') >= 0 || ruleId.indexOf('vat') >= 0 || ruleId.indexOf('sst') >= 0;
    var isProperty = ruleId.indexOf('stamp-duty') >= 0 || ruleId.indexOf('property-tax') >= 0;

    if (isIncomeTax) {
      terms = [
        { term: tr('wb.term_eff_rate'), definition: tr('wb.def_eff_rate') },
        { term: tr('wb.term_marg_rate'), definition: tr('wb.def_marg_rate') },
        { term: tr('wb.term_taxable'), definition: tr('wb.def_taxable') },
        { term: tr('wb.term_takehome'), definition: tr('wb.def_takehome') },
        { term: tr('wb.term_prog'), definition: tr('wb.def_prog') }
      ];
    } else if (isVatGst) {
      terms = [
        { term: tr('wb.term_vatgst'), definition: tr('wb.def_vatgst') },
        { term: tr('wb.term_inc'), definition: tr('wb.def_inc') },
        { term: tr('wb.term_exc'), definition: tr('wb.def_exc') },
        { term: tr('wb.term_net_amt'), definition: tr('wb.def_net_amt') },
        { term: tr('wb.term_tot_amt'), definition: tr('wb.def_tot_amt') }
      ];
    } else if (isProperty) {
      terms = [
        { term: tr('wb.term_stamp'), definition: tr('wb.def_stamp') },
        { term: tr('wb.term_prop'), definition: tr('wb.def_prop') },
        { term: tr('wb.term_nav'), definition: tr('wb.def_nav') },
        { term: tr('wb.term_tot_cost'), definition: tr('wb.def_tot_cost') }
      ];
    } else {
      terms = [
        { term: tr('wb.term_eff_rate'), definition: tr('wb.def_eff_rate') },
        { term: tr('wb.term_tax_amt'), definition: tr('wb.def_tax_amt') },
        { term: tr('wb.term_net_amt'), definition: tr('wb.def_net_amt') },
        { term: tr('wb.term_tot_amt'), definition: tr('wb.def_tot_amt') }
      ];
    }

    var items = terms.map(function(t) {
      return '<div class="tax-term-card">' +
        '<h4 class="tax-term-name">' + t.term + '</h4>' +
        '<p class="tax-term-definition">' + t.definition + '</p>' +
      '</div>';
    }).join('');

    return '<div class="tax-explainer" role="region" aria-label="' + tr('wb.understanding_results') + '">' +
      '<h3 class="tax-explainer-title">' + tr('wb.understanding_results') + '</h3>' +
      '<div class="tax-explainer-grid">' + items + '</div>' +
    '</div>';
  }

  function copyPremiumResult() {
    var text = resultDiv ? resultDiv.innerText : '';
    if (!text) return;
    navigator.clipboard.writeText(text).then(function() {
      var btns = document.querySelectorAll('.result-action-btn--copy');
      btns.forEach(function(btn) {
        var original = btn.innerHTML;
        btn.innerHTML = '<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg><span>' + tr('wb.copied') + '</span>';
        setTimeout(function() { btn.innerHTML = original; }, 2000);
      });
    }).catch(function() {});
  }

  function sharePremiumResult() {
    var text = resultDiv ? resultDiv.innerText : '';
    var title = document.title || 'Finsiva Tax Calculator Result';
    var url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: title, text: text, url: url }).catch(function() {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url + '\n\n' + text).then(function() {
        var btn = document.getElementById('premium-share-btn');
        if (btn) {
          var original = btn.innerHTML;
          btn.innerHTML = '<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg><span>' + tr('wb.link_copied') + '</span>';
          setTimeout(function() { btn.innerHTML = original; }, 2000);
        }
      }).catch(function() {});
    }
  }

  function markInvalid(input) {
    input.classList.add('border-danger');
  }

  function clearInvalid(input) {
    input.classList.remove('border-danger');
  }

  // ============================================================
  // CALCULATOR IMPLEMENTATIONS
  // ============================================================

  function calcGenericIncomeTax(brackets) {
    var income = getInput('annualIncome') || 0;
    var tax = pTax(income, brackets);
    var effectiveRate = income > 0 ? (tax / income * 100) : 0;
    setOutput('taxableIncome', income, 'currency');
    setOutput('incomeTax', tax, 'currency');
    setOutput('effectiveRate', effectiveRate, 'percentage');
    setOutput('takeHomePay', income - tax, 'currency');
  }

  function calcMYTaxFiling() {
    var income = parseFloat(getInput('annualIncome')) || 0;
    var resident = getInput('residentStatus') !== 'non_resident';
    var married = getInput('maritalStatus') === 'married';
    var taxable = income;
    var tax = 0;
    if (resident) {
      var relief = 9000 + (married ? 4000 : 0);
      taxable = Math.max(0, income - relief);
      tax = pTax(taxable, [
        [5000, 0.00],
        [20000, 0.01],
        [35000, 0.03],
        [50000, 0.06],
        [70000, 0.11],
        [100000, 0.19],
        [400000, 0.25],
        [600000, 0.26],
        [2000000, 0.28],
        [100000000, 0.30]
      ]);
      if (taxable <= 35000) tax = Math.max(0, tax - 400);
    } else {
      tax = income * 0.30;
    }
    var effective = income > 0 ? (tax / income * 100) : 0;
    setOutput('taxableIncome', taxable, 'currency');
    setOutput('incomeTax', tax, 'currency');
    setOutput('effectiveRate', effective, 'percentage');
  }

  function calcMYBusinessIncomeTax() {
    var rev = parseFloat(getInput('businessRevenue')) || 0;
    var exp = parseFloat(getInput('businessExpenses')) || 0;
    var entity = getInput('entityType') || 'sole_prop';
    var chargeable = Math.max(0, rev - exp);
    var tax = 0;

    if (entity === 'company') {
      tax = chargeable * 0.24;
    } else if (entity === 'sm_e') {
      if (chargeable <= 150000) {
        tax = chargeable * 0.15;
      } else if (chargeable <= 600000) {
        tax = 150000 * 0.15 + (chargeable - 150000) * 0.17;
      } else {
        tax = 150000 * 0.15 + 450000 * 0.17 + (chargeable - 600000) * 0.24;
      }
    } else {
      tax = pTax(chargeable, [
        [5000, 0.00],
        [20000, 0.01],
        [35000, 0.03],
        [50000, 0.06],
        [70000, 0.11],
        [100000, 0.19],
        [400000, 0.25],
        [600000, 0.26],
        [2000000, 0.28],
        [100000000, 0.30]
      ]);
    }
    var effective = rev > 0 ? (tax / rev * 100) : 0;
    setOutput('chargeableIncome', chargeable, 'currency');
    setOutput('businessTax', tax, 'currency');
    setOutput('effectiveRate', effective, 'percentage');
  }

  function calcHKProfitsTax() {
    var profits = getInput('assessableProfits') || 0;
    var businessType = getInput('businessType') || 'corporation';
    var tax = 0;
    if (businessType === 'corporation' || businessType === 'c_corp') {
      tax = Math.min(profits, 2000000) * 0.0825 + Math.max(0, profits - 2000000) * 0.165;
    } else {
      tax = Math.min(profits, 2000000) * 0.075 + Math.max(0, profits - 2000000) * 0.15;
    }
    var effectiveRate = profits > 0 ? (tax / profits * 100) : 0;
    setOutput('assessableProfits', profits, 'currency');
    setOutput('profitsTax', tax, 'currency');
    setOutput('incomeTax', tax, 'currency');
    setOutput('effectiveRate', effectiveRate, 'percentage');
    setOutput('takeHomePay', profits - tax, 'currency');
  }

  function calcUSFederalIncomeTax() {
    var income = getInput('annualIncome') || 0;
    var status = getInput('filingStatus') || 'single';
    var stdDedType = getInput('standardDeduction') || 'standard';
    var itemized = parseFloat(getInput('itemizedAmount')) || 0;
    var year = parseInt(getInput('taxYear')) || 2025;

    var deduction = stdDedType === 'standard' ? getUSStandardDeduction(status, year) : itemized;
    var taxable = Math.max(0, income - deduction);
    var brackets = getUSBrackets(status, year);
    var tax = pTax(taxable, brackets);
    var marginal = taxable > 0 ? mRate(taxable, brackets) : 0;
    var effective = income > 0 ? (tax / income * 100) : 0;
    setOutput('taxableIncome', taxable, 'currency');
    setOutput('federalTax', tax, 'currency');
    setOutput('effectiveRate', effective, 'percentage');
    setOutput('marginalRate', marginal, 'percentage');
    setOutput('takeHomePay', income - tax, 'currency');
  }

  function calcStateTax() {
    var income = getInput('annualIncome') || 0;
    var state = getInput('state') || 'CA';
    var status = getInput('filingStatus') || 'single';
    var rates = {};
    if (status === 'married_joint') {
      rates = {
        CA: [[17618,0.01],[41726,0.02],[65306,0.04],[91538,0.06],[115648,0.08],[590742,0.093],[1000000,0.103],[100000000,0.123]],
        NY: [[17000,0.04],[26000,0.045],[44000,0.0525],[77500,0.059],[215400,0.0645],[500000,0.0685],[100000000,0.0965]],
        TX: [[100000000,0]], FL: [[100000000,0]], WA: [[100000000,0]], AZ: [[100000000,0.025]], CO: [[100000000,0.044]], GA: [[100000000,0.0549]], IL: [[100000000,0.0495]], AL: [[500,0.02],[3000,0.04],[100000000,0.05]]
      };
    } else {
      rates = {
        CA: [[10099,0.01],[23942,0.02],[37788,0.04],[52455,0.06],[68523,0.08],[406176,0.093],[1000000,0.103],[100000000,0.123]],
        NY: [[8500,0.04],[11700,0.045],[25000,0.0525],[50000,0.059],[100000,0.0645],[250000,0.0685],[100000000,0.0965]],
        TX: [[100000000,0]], FL: [[100000000,0]], WA: [[100000000,0]], AZ: [[100000000,0.025]], CO: [[100000000,0.044]], GA: [[100000000,0.0549]], IL: [[100000000,0.0495]], AL: [[500,0.02],[3000,0.04],[100000000,0.05]]
      };
    }
    var brackets = rates[state] || rates['CA'];
    var tax = pTax(income, brackets);
    setOutput('stateTax', tax, 'currency');
    setOutput('effectiveRate', income > 0 ? tax/income*100 : 0, 'percentage');
    setOutput('takeHomePay', income - tax, 'currency');
  }

  function calcFICA() {
    var income = getInput('annualIncome') || 0;
    var type = getInput('employmentType') || 'employed';
    var pretax = parseFloat(getInput('pretaxBenefits')) || 0;
    var extraMedIncome = parseFloat(getInput('additionalMedicare')) || 0;
    var year = parseInt(getInput('taxYear')) || 2025;
    var ssWageBase = year >= 2026 ? 184500 : year >= 2025 ? 176100 : 168600;
    var taxableForSS = Math.max(0, income - pretax);
    if (type === 'self_employed') {
      var netSE = taxableForSS * 0.9235;
      var seSS = netSE >= 400 ? Math.min(netSE, ssWageBase) * 0.124 : 0;
      var seMed = netSE >= 400 ? netSE * 0.029 : 0;
      var seAddMed = netSE > 200000 ? (netSE - 200000) * 0.009 : 0;
      var totalSE = seSS + seMed + seAddMed;
      setOutput('socialSecurity', seSS, 'currency');
      setOutput('medicare', seMed, 'currency');
      setOutput('additionalMedicare', seAddMed, 'currency');
      setOutput('additionalMedicareTax', seAddMed, 'currency');
      setOutput('totalFICA', totalSE, 'currency');
      setOutput('employerMatch', 0, 'currency');
      return;
    }
    var ss = Math.min(taxableForSS, ssWageBase) * 0.062;
    var medicareWages = taxableForSS + extraMedIncome;
    var medicare = medicareWages * 0.0145;
    var additionalMedicare = medicareWages > 200000 ? (medicareWages - 200000) * 0.009 : 0;
    var total = ss + medicare + additionalMedicare;
    var employerMatch = ss + medicare;
    setOutput('socialSecurity', ss, 'currency');
    setOutput('medicare', medicare, 'currency');
    setOutput('additionalMedicare', additionalMedicare, 'currency');
    setOutput('additionalMedicareTax', additionalMedicare, 'currency');
    setOutput('totalFICA', total, 'currency');
    setOutput('employerMatch', employerMatch, 'currency');
  }

  function calcUSSelfEmploymentTax() {
    var netProfit = getInput('netSelfEmploymentIncome') || getInput('annualIncome') || 0;
    var year = parseInt(getInput('taxYear')) || 2025;
    var ssWageBase = year >= 2026 ? 184500 : year >= 2025 ? 176100 : 168600;
    var netEarnings = netProfit * 0.9235;
    var ss = netEarnings >= 400 ? Math.min(netEarnings, ssWageBase) * 0.124 : 0;
    var baseMed = netEarnings >= 400 ? netEarnings * 0.029 : 0;
    var addMed = netEarnings > 200000 ? (netEarnings - 200000) * 0.009 : 0;
    var seTax = ss + baseMed + addMed;
    var deductiblePortion = (ss + baseMed) * 0.5;
    var effectiveRate = netProfit > 0 ? (seTax / netProfit) * 100 : 0;
    setOutput('seTax', seTax, 'currency');
    setOutput('deductiblePortion', deductiblePortion, 'currency');
    setOutput('effectiveRate', effectiveRate, 'percentage');
  }

  function calcCorporate() {
    var income = getInput('taxableIncome') || 0;
    var entity = getInput('entityType') || 'c_corp';
    var tax = entity === 'c_corp' ? income * 0.21 : 0;
    var afterTax = entity === 'c_corp' ? income - tax : income;
    setOutput('corporateTax', tax, 'currency');
    setOutput('effectiveRate', income > 0 ? (entity === 'c_corp' ? 21 : 0) : 0, 'percentage');
    setOutput('afterTaxIncome', afterTax, 'currency');
  }

  function calcCapitalGains() {
    var gain = getInput('gainAmount') || 0;
    var ordinary = getInput('ordinaryIncome') || 0;
    var status = getInput('filingStatus') || 'single';
    var holding = getInput('holdingPeriod') || 'long_term';
    var asset = getInput('assetType') || 'stock';
    var year = parseInt(getInput('taxYear')) || 2025;
    var tax = 0;
    if (holding === 'short_term') {
      var ordBrackets = getUSBrackets(status, year);
      tax = Math.max(0, pTax(ordinary + gain, ordBrackets) - pTax(ordinary, ordBrackets));
    } else if (asset === 'collectibles') {
      var cBrackets = getUSBrackets(status, year);
      var margOrd = mRate(ordinary + gain, cBrackets) / 100;
      tax = gain * Math.min(0.28, margOrd);
    } else {
      var cgBrackets;
      if (year >= 2026) {
        if (status === 'married_joint') cgBrackets = [[98900,0],[613700,0.15],[100000000,0.20]];
        else if (status === 'head_of_household') cgBrackets = [[66200,0],[579600,0.15],[100000000,0.20]];
        else cgBrackets = [[49450,0],[545500,0.15],[100000000,0.20]];
      } else if (year >= 2025) {
        if (status === 'married_joint') cgBrackets = [[96700,0],[600050,0.15],[100000000,0.20]];
        else if (status === 'head_of_household') cgBrackets = [[64750,0],[566700,0.15],[100000000,0.20]];
        else cgBrackets = [[48350,0],[533400,0.15],[100000000,0.20]];
      } else {
        if (status === 'married_joint') cgBrackets = [[94050,0],[583750,0.15],[100000000,0.20]];
        else if (status === 'head_of_household') cgBrackets = [[63000,0],[551350,0.15],[100000000,0.20]];
        else cgBrackets = [[47025,0],[518900,0.15],[100000000,0.20]];
      }
      tax = Math.max(0, pTax(ordinary + gain, cgBrackets) - pTax(ordinary, cgBrackets));
    }
    setOutput('capitalGainsTax', tax, 'currency');
    setOutput('effectiveRate', gain > 0 ? (tax/gain*100) : 0, 'percentage');
    setOutput('afterTaxGain', gain - tax, 'currency');
  }

  function calcIndiaIncomeTax() {
    var regime = getInput('regime') || 'new';
    var ageGroup = getInput('ageGroup') || 'below_60';
    var taxYear = String(getInput('taxYear') || '2025-26');
    var salary = getInput('annualSalary') || 0;
    var otherIncome = parseFloat(getInput('otherIncome')) || 0;
    var hra = parseFloat(getInput('hraReceived')) || 0;
    var section80C = parseFloat(getInput('section80C')) || 0;
    var section80D = parseFloat(getInput('section80D')) || 0;
    var homeLoanInterest = parseFloat(getInput('homeLoanInterest')) || 0;
    var grossIncome = salary + otherIncome;
    var totalDeductions = 0;
    var taxableIncome = 0;
    var incomeTax = 0;

    if (regime === 'new') {
      totalDeductions = salary > 0 ? Math.min(salary, 75000) : 0;
      taxableIncome = Math.max(0, grossIncome - totalDeductions);
      if (taxYear === '2024-25') {
        incomeTax = pTax(taxableIncome, [[300000,0],[700000,0.05],[1000000,0.10],[1200000,0.15],[1500000,0.20],[100000000,0.30]]);
        if (taxableIncome <= 700000) incomeTax = 0;
        else incomeTax = Math.min(incomeTax, taxableIncome - 700000);
      } else {
        incomeTax = pTax(taxableIncome, [[400000,0],[800000,0.05],[1200000,0.10],[1600000,0.15],[2000000,0.20],[2400000,0.25],[100000000,0.30]]);
        if (taxableIncome <= 1200000) incomeTax = 0;
        else incomeTax = Math.min(incomeTax, taxableIncome - 1200000);
      }
    } else {
      var standardDeduction = salary > 0 ? Math.min(salary, 50000) : 0;
      var max80D = ageGroup === 'below_60' ? 25000 : 50000;
      totalDeductions = standardDeduction + Math.min(section80C, 150000) + Math.min(section80D, max80D) + Math.min(homeLoanInterest, 200000) + hra;
      taxableIncome = Math.max(0, grossIncome - totalDeductions);
      var oldSlabs = ageGroup === 'super_senior'
        ? [[500000,0],[1000000,0.20],[100000000,0.30]]
        : ageGroup === 'senior'
          ? [[300000,0],[500000,0.05],[1000000,0.20],[100000000,0.30]]
          : [[250000,0],[500000,0.05],[1000000,0.20],[100000000,0.30]];
      incomeTax = pTax(taxableIncome, oldSlabs);
      if (taxableIncome <= 500000) {
        incomeTax = 0;
      }
    }
    var cess = incomeTax * 0.04;
    var totalTax = incomeTax + cess;
    var effectiveRate = grossIncome > 0 ? (totalTax / grossIncome * 100) : 0;
    setOutput('grossIncome', grossIncome, 'currency');
    setOutput('totalDeductions', totalDeductions, 'currency');
    setOutput('taxableIncome', taxableIncome, 'currency');
    setOutput('incomeTax', incomeTax, 'currency');
    setOutput('cess', cess, 'currency');
    setOutput('totalTax', totalTax, 'currency');
    setOutput('effectiveRate', effectiveRate, 'percentage');
    setOutput('takeHomePay', grossIncome - totalTax, 'currency');
  }

  function calcGenericVATorGST(rate, type) {
    var amount = getInput('amount') || 0;
    rate = parseFloat(rate) || 0;
    var vatAmount, totalAmount, netAmount;
    if (type === 'inclusive') {
      vatAmount = amount - (amount / (1 + rate));
      netAmount = amount / (1 + rate);
      totalAmount = amount;
    } else {
      vatAmount = amount * rate;
      netAmount = amount;
      totalAmount = amount * (1 + rate);
    }
    setOutput('vatAmount', vatAmount, 'currency');
    setOutput('gstAmount', vatAmount, 'currency');
    setOutput('taxAmount', vatAmount, 'currency');
    setOutput('totalAmount', totalAmount, 'currency');
    setOutput('netAmount', netAmount, 'currency');
  }

  function calcSST() {
    var amount = getInput('amount') || 0;
    var taxType = getInput('taxType') || 'sales_10';
    var calcType = getInput('calculationType') || 'exclusive';
    var rate = taxType === 'sales_5' ? 0.05 : taxType === 'sales_10' ? 0.10 : taxType === 'service_6' ? 0.06 : 0.08;
    calcGenericVATorGST(rate, calcType);
  }

  function calcTDS() {
    var amount = getInput('amount') || 0;
    var type = getInput('paymentType') || 'professional';
    var pan = getInput('panAvailable') || 'yes';
    var rate = 0;
    if (type === 'professional' || type === 'interest' || type === 'rent') rate = pan === 'no' ? 0.20 : 0.10;
    else if (type === 'contractor') rate = pan === 'no' ? 0.20 : 0.02;
    else if (type === 'salary' || type === 'dividend') rate = 0;
    setOutput('tdsRate', rate * 100, 'percentage');
    setOutput('tdsAmount', amount * rate, 'currency');
    setOutput('netAmount', amount * (1 - rate), 'currency');
  }

  function calcUKIncomeTax() {
    var income = getInput('annualIncome') || 0;
    var personalAllowance = 12570;
    if (income > 100000) {
      personalAllowance = Math.max(0, 12570 - (income - 100000) / 2);
    }
    var taxableIncome = Math.max(0, income - personalAllowance);
    var basic = Math.min(taxableIncome, 37700) * 0.20;
    var higher = Math.min(Math.max(taxableIncome - 37700, 0), 87440) * 0.40;
    var additional = Math.max(0, taxableIncome - 125140) * 0.45;
    var incomeTax = basic + higher + additional;
    var effectiveRate = income > 0 ? (incomeTax / income * 100) : 0;
    setOutput('taxableIncome', taxableIncome, 'currency');
    setOutput('incomeTax', incomeTax, 'currency');
    setOutput('effectiveRate', effectiveRate, 'percentage');
    setOutput('takeHomePay', income - incomeTax, 'currency');
  }

  function calcNIContributions() {
    var income = getInput('annualIncome') || 0;
    var type = getInput('employmentType') || 'employed';
    var pt = 12570, uh = 50270;
    var ni = 0;
    if (type === 'employed') {
      if (income > pt) {
        ni = Math.min(income - pt, uh - pt) * 0.08 + Math.max(0, income - uh) * 0.02;
      }
    } else {
      if (income > pt) {
        ni = Math.min(income - pt, uh - pt) * 0.06 + Math.max(0, income - uh) * 0.02;
      }
    }
    var rate = income > 0 ? (ni / income * 100) : 0;
    setOutput('niContributions', ni, 'currency');
    setOutput('effectiveRate', rate, 'percentage');
  }

  function calcHKSalariesTax() {
    var income = getInput('annualIncome') || 0;
    var mpfEl = document.getElementById('mpfContributions');
    var rawMpf = mpfEl && mpfEl.value !== '' ? parseFloat(mpfEl.value) : NaN;
    var mpfInput = Number.isFinite(rawMpf) ? Math.max(0, rawMpf) : (income * 0.05);
    var mpf = Math.min(mpfInput, 18000);
    var marital = getInput('maritalStatus') || 'single';
    var children = parseInt(getInput('dependentChildren')) || 0;
    var allowance = marital === 'married' ? 264000 : 132000;
    var childAllowance = Math.min(children, 9) * 130000;
    var allowances = allowance + childAllowance;
    var net = Math.max(0, income - mpf - allowances);
    var progressive = pTax(net, [[50000,0.02],[100000,0.06],[150000,0.10],[200000,0.14],[100000000,0.17]]);
    var netIncome = Math.max(0, income - mpf);
    var standard = Math.min(netIncome, 5000000) * 0.15 + Math.max(0, netIncome - 5000000) * 0.16;
    var tax = Math.min(progressive, standard);
    tax = Math.max(0, tax - 3000);
    setOutput('totalIncome', income, 'currency');
    setOutput('allowances', allowances, 'currency');
    setOutput('netChargeableIncome', net, 'currency');
    setOutput('salariesTax', tax, 'currency');
    setOutput('effectiveRate', income > 0 ? (tax/income*100) : 0, 'percentage');
    var takeHome = (ruleId === 'hong-kong-salaries-tax-hk-net-salary-calculator') ? Math.max(0, income - tax - mpf) : Math.max(0, income - tax);
    setOutput('takeHomePay', takeHome, 'currency');
  }

  function calcIDIncomeTax() {
    var income = getInput('annualIncome') || 0;
    var ptkpStatus = getInput('ptkpStatus') || 'TK/0';
    var ptkp = 54000000;
    if (ptkpStatus === 'TK/1' || ptkpStatus === 'K/0') ptkp = 58500000;
    else if (ptkpStatus === 'TK/2' || ptkpStatus === 'K/1') ptkp = 63000000;
    else if (ptkpStatus === 'TK/3' || ptkpStatus === 'K/2') ptkp = 67500000;
    else if (ptkpStatus === 'K/3') ptkp = 72000000;

    var taxableIncome = Math.max(0, income - ptkp);
    var tax = pTax(taxableIncome, [
      [60000000, 0.05],
      [250000000, 0.15],
      [500000000, 0.25],
      [5000000000, 0.30],
      [100000000000, 0.35]
    ]);
    var effectiveRate = income > 0 ? (tax / income * 100) : 0;
    setOutput('grossIncome', income, 'currency');
    setOutput('taxableIncome', taxableIncome, 'currency');
    setOutput('incomeTax', tax, 'currency');
    setOutput('effectiveRate', effectiveRate, 'percentage');
    setOutput('takeHomePay', income - tax, 'currency');
  }

  function calcMYRentalIncomeTax() {
    var rent = getInput('rentalIncome') || 0;
    var exp = getInput('propertyExpenses') || 0;
    var interest = getInput('loanInterest') || 0;
    var totalDeductions = exp + interest;
    var netRent = Math.max(0, rent - totalDeductions);
    var tax = pTax(netRent, [
      [5000, 0.00],
      [20000, 0.01],
      [35000, 0.03],
      [50000, 0.06],
      [70000, 0.11],
      [100000, 0.19],
      [400000, 0.25],
      [600000, 0.26],
      [2000000, 0.28],
      [100000000, 0.30]
    ]);
    var effRate = rent > 0 ? (tax / rent) * 100 : 0;
    setOutput('netRentalIncome', netRent, 'currency');
    setOutput('rentalTax', tax, 'currency');
    setOutput('effectiveRate', effRate, 'percentage');
  }

  function calcMYForeignIncomeTax() {
    var local = getInput('localIncome') || 0;
    var foreign = getInput('foreignIncome') || 0;
    var hasDTA = (getInput('taxTreaty') || 'no') === 'yes';
    var total = local + foreign;
    var chargeable = Math.max(0, total - 9000);
    var grossTax = pTax(chargeable, [
      [5000, 0.00],
      [20000, 0.01],
      [35000, 0.03],
      [50000, 0.06],
      [70000, 0.11],
      [100000, 0.19],
      [400000, 0.25],
      [600000, 0.26],
      [2000000, 0.28],
      [100000000, 0.30]
    ]);
    if (chargeable <= 35000 && chargeable > 0) {
      grossTax = Math.max(0, grossTax - 400);
    }
    var foreignShare = total > 0 ? (foreign / total) : 0;
    var foreignTaxUnrelieved = grossTax * foreignShare;
    var foreignTax = foreignTaxUnrelieved;
    var finalTax = grossTax;
    if (hasDTA && foreign > 0) {
      var dtaRelief = foreignTaxUnrelieved * 0.50;
      foreignTax = Math.max(0, foreignTaxUnrelieved - dtaRelief);
      finalTax = Math.max(0, grossTax - dtaRelief);
    }
    var effRate = total > 0 ? (finalTax / total) * 100 : 0;
    setOutput('totalIncome', total, 'currency');
    setOutput('foreignIncomeTax', foreignTax, 'currency');
    setOutput('totalTax', finalTax, 'currency');
    setOutput('effectiveRate', effRate, 'percentage');
  }

        function calcMYTaxReliefs() {
    var income = getInput('annualIncome') || 0;
    var epf = Math.min(parseFloat(getInput('epfContribution')) || 0, 4000);
    var lifeIns = Math.min(parseFloat(getInput('lifeInsurance')) || 0, 3000);
    var edu = Math.min(parseFloat(getInput('educationExpense')) || 0, 7000);
    var med = Math.min(parseFloat(getInput('medicalExpense')) || 0, 10000);
    var personal = 9000;
    var totalReliefs = personal + epf + lifeIns + edu + med;
    var chargeable = Math.max(0, income - totalReliefs);

    var baseChargeable = Math.max(0, income - personal);
    var baseTax = pTax(baseChargeable, [
      [5000, 0.00], [20000, 0.01], [35000, 0.03], [50000, 0.06],
      [70000, 0.11], [100000, 0.19], [400000, 0.25], [600000, 0.26],
      [2000000, 0.28], [100000000, 0.30]
    ]);
    var relievedTax = pTax(chargeable, [
      [5000, 0.00], [20000, 0.01], [35000, 0.03], [50000, 0.06],
      [70000, 0.11], [100000, 0.19], [400000, 0.25], [600000, 0.26],
      [2000000, 0.28], [100000000, 0.30]
    ]);
    var taxSavings = Math.max(0, baseTax - relievedTax);

    setOutput('totalReliefs', totalReliefs, 'currency');
    setOutput('chargeableIncome', chargeable, 'currency');
    setOutput('taxSavings', taxSavings, 'currency');
  }

  function calcMYIncomeTax() {
    var income = getInput('annualIncome') || 0;
    var resident = getInput('residentStatus') !== 'non_resident';
    var married = getInput('maritalStatus') === 'married';
    var taxableIncome = income;
    var tax = 0;
    if (resident) {
      var personalRelief = 9000 + (married ? 4000 : 0);
      taxableIncome = Math.max(0, income - personalRelief);
      tax = pTax(taxableIncome, [
        [5000, 0.00],
        [20000, 0.01],
        [35000, 0.03],
        [50000, 0.06],
        [70000, 0.11],
        [100000, 0.19],
        [400000, 0.25],
        [600000, 0.26],
        [2000000, 0.28],
        [100000000, 0.30]
      ]);
      if (taxableIncome <= 35000) {
        tax = Math.max(0, tax - 400);
      }
    } else {
      tax = taxableIncome * 0.30;
    }
    var effectiveRate = income > 0 ? (tax / income * 100) : 0;
    setOutput('taxableIncome', taxableIncome, 'currency');
    setOutput('incomeTax', tax, 'currency');
    setOutput('effectiveRate', effectiveRate, 'percentage');
    setOutput('takeHomePay', income - tax, 'currency');
  }

  function calcPKIncomeTax() {
    var grossIncome = getInput('annualIncome') || 0;
    var propExpenses = parseFloat(getInput('propertyExpenses')) || 0;
    var empType = getInput('employmentType') || 'employed';
    var taxYear = String(getInput('taxYear') || '2025-26');
    var isRental = ruleId === 'pakistan-property-tax-rental-income-tax-calculator';
    var isBusiness = ruleId === 'pakistan-income-tax-business-income-tax-calculator' || empType === 'self_employed' || isRental;
    var taxable = isRental ? Math.max(0, grossIncome - propExpenses) : grossIncome;
    var tax = 0;

    if (isBusiness) {
      // FBR Non-Salaried / Business Individual slabs (Finance Act 2024 & 2025)
      tax = pTax(taxable, [
        [600000, 0.00],
        [1200000, 0.15],
        [1600000, 0.20],
        [3200000, 0.30],
        [5600000, 0.40],
        [100000000, 0.45]
      ]);
      if (taxable > 10000000) tax *= 1.10;
    } else if (taxYear === '2024-25') {
      tax = pTax(taxable, [
        [600000, 0.00],
        [1200000, 0.05],
        [2200000, 0.15],
        [3200000, 0.25],
        [4100000, 0.30],
        [100000000, 0.35]
      ]);
      if (taxable > 10000000) tax *= 1.10;
    } else {
      // Finance Act 2025 (Tax Year 2025-26) Salaried slabs
      tax = pTax(taxable, [
        [600000, 0.00],
        [1200000, 0.01],
        [2200000, 0.11],
        [3200000, 0.23],
        [4100000, 0.30],
        [100000000, 0.35]
      ]);
      if (taxable > 10000000) tax *= 1.09;
    }

    var effectiveRate = grossIncome > 0 ? (tax / grossIncome * 100) : 0;
    setOutput('taxableIncome', taxable, 'currency');
    setOutput('incomeTax', tax, 'currency');
    setOutput('effectiveRate', effectiveRate, 'percentage');
    setOutput('takeHomePay', grossIncome - tax, 'currency');
  }

  function calcPHIncomeTax() {
    var income = getInput('annualIncome') || 0;
    var empType = getInput('employmentType') || 'employed';
    var tax = 0;
    if (empType === 'self_employed' && income <= 3000000) {
      var flat8 = Math.max(0, income - 250000) * 0.08;
      var graduated = pTax(income, [
        [250000, 0.00],
        [400000, 0.15],
        [800000, 0.20],
        [2000000, 0.25],
        [8000000, 0.30],
        [100000000, 0.35]
      ]);
      tax = Math.min(flat8, graduated);
    } else {
      tax = pTax(income, [
        [250000, 0.00],
        [400000, 0.15],
        [800000, 0.20],
        [2000000, 0.25],
        [8000000, 0.30],
        [100000000, 0.35]
      ]);
    }
    var effectiveRate = income > 0 ? (tax / income * 100) : 0;
    setOutput('taxableIncome', income, 'currency');
    setOutput('incomeTax', tax, 'currency');
    setOutput('effectiveRate', effectiveRate, 'percentage');
    setOutput('takeHomePay', income - tax, 'currency');
  }

  function calcNZIncomeTax() {
    var income = getInput('annualIncome') || 0;
    var tax = pTax(income, [
      [15600, 0.105],
      [53500, 0.175],
      [78100, 0.30],
      [180000, 0.33],
      [100000000, 0.39]
    ]);
    var effectiveRate = income > 0 ? (tax / income * 100) : 0;
    setOutput('taxableIncome', income, 'currency');
    setOutput('incomeTax', tax, 'currency');
    setOutput('effectiveRate', effectiveRate, 'percentage');
    setOutput('takeHomePay', income - tax, 'currency');
  }

  function calcSGIncomeTax() {
    var income = getInput('annualIncome') || 0;
    var resident = getInput('residentStatus') !== 'non_resident';
    var donations = parseFloat(getInput('donations')) || 0;
    var taxableIncome = income;
    if (resident && donations > 0) {
      taxableIncome = Math.max(0, income - donations * 2.5);
    }
    var irasBrackets = [
      [20000, 0],
      [30000, 0.02],
      [40000, 0.035],
      [80000, 0.07],
      [120000, 0.115],
      [160000, 0.15],
      [200000, 0.18],
      [240000, 0.19],
      [280000, 0.195],
      [320000, 0.20],
      [500000, 0.22],
      [1000000, 0.23],
      [100000000, 0.24]
    ];
    var tax = 0;
    if (resident) {
      tax = pTax(taxableIncome, irasBrackets);
      tax = Math.max(0, tax - Math.min(tax * 0.50, 200));
    } else {
      var progressive = pTax(taxableIncome, irasBrackets);
      tax = Math.max(taxableIncome * 0.15, progressive);
    }
    var effectiveRate = income > 0 ? (tax / income * 100) : 0;
    setOutput('taxableIncome', taxableIncome, 'currency');
    setOutput('incomeTax', tax, 'currency');
    setOutput('effectiveRate', effectiveRate, 'percentage');
    setOutput('takeHomePay', income - tax, 'currency');
  }

  function calcHKStampDuty() {
    var price = getInput('propertyPrice') || 0;
    var propType = getInput('propertyType') || 'residential';
    var duty = 0;
    if (price <= 4000000) {
      duty = 100;
    } else if (price <= 4323780) {
      duty = 100 + (price - 4000000) * 0.20;
    } else if (price <= 4500000) {
      duty = price * 0.015;
    } else if (price <= 4935480) {
      duty = 67500 + (price - 4500000) * 0.10;
    } else if (price <= 6000000) {
      duty = price * 0.0225;
    } else if (price <= 6642860) {
      duty = 135000 + (price - 6000000) * 0.10;
    } else if (price <= 9000000) {
      duty = price * 0.03;
    } else if (price <= 10080000) {
      duty = 270000 + (price - 9000000) * 0.10;
    } else if (price <= 20000000) {
      duty = price * 0.0375;
    } else if (price <= 21739120) {
      duty = 750000 + (price - 20000000) * 0.10;
    } else if (price <= 100000000 || propType !== 'residential') {
      duty = price * 0.0425;
    } else if (price <= 109574470) {
      duty = 4250000 + (price - 100000000) * 0.30;
    } else {
      duty = price * 0.065;
    }
    var rate = price > 0 ? (duty / price * 100) : 0;
    setOutput('stampDuty', duty, 'currency');
    setOutput('effectiveRate', rate, 'percentage');
    setOutput('totalCost', price + duty, 'currency');
  }

  function calcSGStampDuty() {
    var price = getInput('propertyPrice') || 0;
    var buyer = getInput('buyerType') || 'citizen_first';
    var propType = getInput('propertyType') || 'residential';
    var bsd = 0;
    if (propType === 'residential') {
      bsd = 0.01 * Math.min(price, 180000) +
            0.02 * Math.max(0, Math.min(price, 360000) - 180000) +
            0.03 * Math.max(0, Math.min(price, 1000000) - 360000) +
            0.04 * Math.max(0, Math.min(price, 1500000) - 1000000) +
            0.05 * Math.max(0, Math.min(price, 3000000) - 1500000) +
            0.06 * Math.max(0, price - 3000000);
    } else {
      bsd = 0.01 * Math.min(price, 180000) +
            0.02 * Math.max(0, Math.min(price, 360000) - 180000) +
            0.03 * Math.max(0, Math.min(price, 1000000) - 360000) +
            0.04 * Math.max(0, Math.min(price, 1500000) - 1000000) +
            0.05 * Math.max(0, price - 1500000);
    }
    var absdRate = 0;
    if (propType === 'residential') {
      if (buyer === 'citizen_second') absdRate = 0.20;
      else if (buyer === 'citizen_subsequent') absdRate = 0.30;
      else if (buyer === 'pr_first') absdRate = 0.05;
      else if (buyer === 'pr_second') absdRate = 0.30;
      else if (buyer === 'pr_subsequent') absdRate = 0.35;
      else if (buyer === 'foreigner') absdRate = 0.60;
      else if (buyer === 'entity') absdRate = 0.65;
    }
    var absd = price * absdRate;
    var total = bsd + absd;
    var effRate = price > 0 ? (total / price * 100) : 0;
    setOutput('bsdAmount', bsd, 'currency');
    setOutput('absdAmount', absd, 'currency');
    setOutput('totalDuty', total, 'currency');
    setOutput('effectiveRate', effRate, 'percentage');
    setOutput('totalAcquisitionCost', price + total, 'currency');
    setOutput('stampDuty', total, 'currency');
    setOutput('totalCost', price + total, 'currency');
  }

  
  // ============================================================
  // DISPATCH
  // ============================================================


  function calcEffectiveRate() {
    var income = getInput('annualIncome') || 0;
    var federal = getInput('federalTax') || 0;
    var state = getInput('stateTax') || 0;
    var fica = getInput('ficaTax') || 0;
    var total = federal + state + fica;
    var rate = income > 0 ? (total / income * 100) : 0;
    setOutput('totalTax', total, 'currency');
    setOutput('effectiveRate', rate, 'percentage');
    setOutput('takeHomePay', income - total, 'currency');
  }

  function calcEstateTax() {
    var estate = getInput('estateValue') || 0;
    var status = getInput('maritalStatus') || 'single';
    var year = parseInt(getInput('taxYear')) || 2025;
    var singleExemption = year >= 2026 ? 15000000 : year >= 2025 ? 13990000 : 13610000;
    var exemption = status === 'married' ? singleExemption * 2 : singleExemption;
    var taxable = Math.max(0, estate - exemption);
    var tax = taxable * 0.40;
    var rate = estate > 0 ? (tax / estate * 100) : 0;
    setOutput('taxableEstate', taxable, 'currency');
    setOutput('estateTax', tax, 'currency');
    setOutput('effectiveRate', rate, 'percentage');
  }

  function calcHKPropertyTax() {
    var rent = getInput('annualIncome') || 0;
    var irrecoverable = getInput('irrecoverableRent') || 0;
    var standard = rent * 0.20;
    var nav = Math.max(0, rent - standard - irrecoverable);
    var tax = nav * 0.15;
    var rate = rent > 0 ? (tax / rent * 100) : 0;
    setOutput('grossRentalIncome', rent, 'currency');
    setOutput('standardDeduction', standard, 'currency');
    setOutput('netAssessableValue', nav, 'currency');
    setOutput('propertyTax', tax, 'currency');
    setOutput('effectiveRate', rate, 'percentage');
  }

  function calcHKRentalStampDuty() {
    var rent = getInput('propertyPrice') || 0;
    var term = getInput('leaseTerm') || '1year';
    var duty = 0;
    if (term === '1year') {
      duty = Math.round(rent * 0.0025);
    } else if (term === '3years') {
      duty = Math.round(rent * 0.005);
    } else {
      duty = Math.round(rent * 0.01);
    }
    duty = Math.max(duty, 5);
    setOutput('stampDuty', duty, 'currency');
  }

  function calcHKFirstRegTax() {
    var value = getInput('vehicleValue') || 0;
    var fuel = getInput('fuelType') || 'petrol';
    var type = getInput('vehicleType') || 'passenger';
    var tax = 0;
    if (type === 'passenger') {
      // Official Hong Kong Transport Dept FRT progressive tiers
      tax = pTax(value, [[150000, 0.46], [300000, 0.86], [500000, 1.15], [100000000, 1.32]]);
      if (fuel === 'electric') {
        tax = Math.max(0, tax - 58500); // General e-PC concession up to HK$58,500 (note EV passenger waiver expired Apr 2026)
      }
    } else if (type === 'motorcycle') {
      tax = fuel === 'electric' ? 0 : value * 0.35;
    } else {
      tax = fuel === 'electric' ? 0 : value * 0.037; // Commercial / light goods vehicle
    }
    var rate = value > 0 ? (tax / value * 100) : 0;
    setOutput('firstRegistrationTax', tax, 'currency');
    setOutput('effectiveRate', rate, 'percentage');
  }

  function calcPKCapitalGain() {
    var gain = getInput('gainAmount') || 0;
    var holding = getInput('holdingPeriod') || 'long_term';
    var asset = getInput('assetType') || 'property';
    var rate = 0;
    if(holding==='short_term') rate = 0.15;
    else if(asset==='property') rate = 0.15;
    else rate = 0.15;
    var tax = gain * rate;
    var effectiveRate = gain>0 ? rate*100 : 0;
    setOutput('capitalGainsTax', tax, 'currency');
    setOutput('effectiveRate', effectiveRate, 'percentage');
    setOutput('afterTaxGain', gain - tax, 'currency');
  }

  function calcPKPropertyTax() {
    var value = getInput('propertyValue') || 0;
    var type = getInput('propertyType') || 'residential';
    var rate = type === 'residential' ? 0.005 : 0.01;
    var tax = value * rate;
    var effectiveRate = value > 0 ? (tax / value * 100) : 0;
    setOutput('propertyTax', tax, 'currency');
    setOutput('effectiveRate', effectiveRate, 'percentage');
  }

  function calcPKTokenTax() {
    var tokenType = getInput('tokenType') || 'vehicle';
    var cc = getInput('engineCapacity') || 0;
    var val = getInput('vehicleValue') || 0;
    var tax = 0;
    if (tokenType === 'vehicle') {
      if (val > 0 && cc > 1000) {
        tax = val * (cc > 2000 ? 0.004 : 0.003); // Punjab/ICT invoice-value annual schedule
      } else if (cc < 1000) tax = 1200;
      else if (cc <= 1300) tax = 2500;
      else if (cc <= 1500) tax = 4500;
      else if (cc <= 1800) tax = 8500;
      else if (cc <= 2000) tax = 14000;
      else if (cc <= 2500) tax = 22000;
      else tax = 35000;
    } else {
      tax = val * 0.001;
    }
    setOutput('tokenTax', tax, 'currency');
  }

  function calcPKVehicleTax() {
    var cc = getInput('engineCapacity') || 0;
    var province = getInput('province') || 'punjab';
    var vtype = getInput('vehicleType') || 'car';
    var tax = 0;
    if (vtype === 'motorcycle') {
      tax = 1500;
    } else if (vtype === 'truck') {
      tax = cc <= 2000 ? 5500 : cc <= 4000 ? 9500 : 15000;
    } else {
      if (cc < 1000) {
        tax = 1200;
      } else if (cc <= 1300) {
        tax = province === 'sindh' ? 3000 : province === 'kpk' ? 2200 : 2500;
      } else if (cc <= 1500) {
        tax = province === 'sindh' ? 5500 : province === 'kpk' ? 4000 : 4500;
      } else if (cc <= 1600) {
        tax = province === 'sindh' ? 7000 : province === 'kpk' ? 5500 : 6000;
      } else if (cc <= 1800) {
        tax = province === 'sindh' ? 9500 : province === 'kpk' ? 7500 : 8500;
      } else if (cc <= 2000) {
        tax = province === 'sindh' ? 16000 : province === 'kpk' ? 12000 : 14000;
      } else if (cc <= 2500) {
        tax = province === 'sindh' ? 25000 : province === 'kpk' ? 18000 : 22000;
      } else {
        tax = province === 'sindh' ? 40000 : province === 'kpk' ? 30000 : 35000;
      }
    }
    setOutput('vehicleTax', tax, 'currency');
  }

  function calcPKSindhVehicleTax() {
    var cc = getInput('engineCapacity') || 0;
    var age = getInput('vehicleAge') || 0;
    var tax = 0;
    if (cc < 1000) tax = 1500;
    else if (cc <= 1300) tax = 3000;
    else if (cc <= 1500) tax = 5500;
    else if (cc <= 1800) tax = 9500;
    else if (cc <= 2000) tax = 16000;
    else if (cc <= 2500) tax = 25000;
    else tax = 40000;
    var transfer = Math.max(2000, 5000 + age * 500);
    setOutput('vehicleTax', tax, 'currency');
    setOutput('transferFee', transfer, 'currency');
  }

  function calcPKIslamabadVehicleTax() {
    var cc = getInput('engineCapacity') || 0;
    var vtype = getInput('vehicleType') || 'car';
    var tax = 0;
    if (vtype === 'motorcycle') {
      tax = 1200;
    } else {
      if (cc < 1000) tax = 1200;
      else if (cc <= 1300) tax = 2500;
      else if (cc <= 1500) tax = 4500;
      else if (cc <= 1800) tax = 8500;
      else if (cc <= 2000) tax = 14000;
      else if (cc <= 2500) tax = 22000;
      else tax = 35000;
    }
    setOutput('vehicleTax', tax, 'currency');
  }

  function calcUKEVTax() {
    var price = getInput('vehiclePrice') || 0;
    var vtype = getInput('vehicleType') || 'bev';
    var regYear = getInput('registrationYear') || 'post_2025';
    var ownership = getInput('ownershipType') || 'company_car';
    var taxBand = getInput('taxBand') || 'higher';

    var vedFirstYear = 0;
    var vedStandardYear = 195; // 2025/26 standard UK VED rate
    var luxurySupplement = 0;

    if (vtype === 'bev') {
      vedFirstYear = regYear === 'post_2025' ? 10 : 0;
      if (price > 40000 && regYear === 'post_2025') {
        luxurySupplement = 425; // 2025/26 Expensive Car Supplement
      }
    } else if (vtype === 'phev') {
      vedFirstYear = 30;
      if (price > 40000) luxurySupplement = 425;
    } else {
      vedFirstYear = 270;
      if (price > 40000) luxurySupplement = 425;
    }

    var totalAnnualVED = vedStandardYear + luxurySupplement;

    var bikRate = 0;
    if (ownership === 'company_car') {
      if (vtype === 'bev') bikRate = 3.0; // 2025/26 BEV BiK rate
      else if (vtype === 'phev') bikRate = 8.0;
      else bikRate = 28.0;
    }

    var bikTaxableValue = ownership === 'company_car' ? price * (bikRate / 100) : 0;

    var taxRatePct = 0.20;
    if (taxBand === 'higher') taxRatePct = 0.40;
    else if (taxBand === 'additional') taxRatePct = 0.45;

    var annualBiKTax = bikTaxableValue * taxRatePct;
    var employerNI = bikTaxableValue * 0.15; // Employer Class 1A NI 15% from April 2025

    setOutput('vedFirstYear', vedFirstYear, 'currency');
    setOutput('vedStandardYear', vedStandardYear, 'currency');
    setOutput('luxuryCarSupplement', luxurySupplement, 'currency');
    setOutput('totalAnnualVED', totalAnnualVED, 'currency');
    setOutput('bikRate', bikRate, 'percentage');
    setOutput('bikTaxableValue', bikTaxableValue, 'currency');
    setOutput('annualBiKTax', annualBiKTax, 'currency');
    setOutput('employerNI', employerNI, 'currency');
  }

  
  function calcSGCorporateTax() {
    var income = getInput('chargeableIncome') || 0;
    var scheme = getInput('scheme') || 'partial';
    var citRebate = getInput('citRebate') || 'yes';

    var grossTax = income * 0.17;
    var exemptIncome = 0;

    if (scheme === 'startup') {
      var t1 = Math.min(income, 100000);
      var t2 = Math.max(0, Math.min(income - 100000, 100000));
      exemptIncome = (t1 * 0.75) + (t2 * 0.50);
    } else {
      var p1 = Math.min(income, 10000);
      var p2 = Math.max(0, Math.min(income - 10000, 190000));
      exemptIncome = (p1 * 0.75) + (p2 * 0.50);
    }

    var taxableProfit = Math.max(0, income - exemptIncome);
    var taxBeforeRebate = taxableProfit * 0.17;
    var citRebateAmount = citRebate === 'yes' ? Math.min(taxBeforeRebate * 0.50, 40000) : 0;
    var netTaxPayable = Math.max(0, taxBeforeRebate - citRebateAmount);
    var effectiveRate = income > 0 ? (netTaxPayable / income) * 100 : 0;

    setOutput('grossTax', grossTax, 'currency');
    setOutput('exemptIncome', exemptIncome, 'currency');
    setOutput('taxableProfit', taxableProfit, 'currency');
    setOutput('citRebateAmount', citRebateAmount, 'currency');
    setOutput('netTaxPayable', netTaxPayable, 'currency');
    setOutput('effectiveRate', effectiveRate, 'percentage');
  }

  function calcUSRetirementSavings() {
    var salary = getInput('annualSalary') || 0;
    var filing = getInput('filingStatus') || 'single';
    var c401k = getInput('contribution401k') || 0;
    var cIRA = getInput('contributionIRA') || 0;
    var cHSA = getInput('contributionHSA') || 0;

    var totalContributions = c401k + cIRA + cHSA;
    var statusKey = filing === 'married' ? 'married_joint' : 'single';
    var stdDed = getUSStandardDeduction(statusKey, 2025);
    var taxable = Math.max(0, salary - stdDed);
    var marginalRate = taxable > 0 ? mRate(taxable, getUSBrackets(statusKey, 2025)) : 10;

    var taxSavings = totalContributions * (marginalRate / 100);
    var takeHomeReduction = Math.max(0, totalContributions - taxSavings);
    var effectiveDiscount = marginalRate;

    setOutput('totalContributions', totalContributions, 'currency');
    setOutput('marginalRate', marginalRate, 'percentage');
    setOutput('taxSavings', taxSavings, 'currency');
    setOutput('takeHomeReduction', takeHomeReduction, 'currency');
    setOutput('effectiveDiscount', effectiveDiscount, 'percentage');
  }

  function calcUSTaxSavingsEstimator() {
    var income = getInput('grossIncome') || 0;
    var filing = getInput('filingStatus') || 'single';
    var itemized = getInput('itemizedDeductions') || 0;
    var preTax = getInput('preTaxDeductions') || 0;
    var credits = getInput('taxCredits') || 0;

    var statusKey = filing === 'married' ? 'married_joint' : filing === 'head' ? 'head_of_household' : 'single';
    var standardDeduction = getUSStandardDeduction(statusKey, 2025);
    var brackets = getUSBrackets(statusKey, 2025);

    var appliedDeduction = Math.max(standardDeduction, itemized);
    var taxableIncome = Math.max(0, income - appliedDeduction - preTax);
    var tax = pTax(taxableIncome, brackets);
    var netTaxPayable = Math.max(0, tax - credits);

    var baselineTaxable = Math.max(0, income - standardDeduction);
    var baselineTax = pTax(baselineTaxable, brackets);
    var totalTaxSaved = Math.max(0, baselineTax - netTaxPayable);

    setOutput('standardDeduction', standardDeduction, 'currency');
    setOutput('appliedDeduction', appliedDeduction, 'currency');
    setOutput('taxableIncome', taxableIncome, 'currency');
    setOutput('netTaxPayable', netTaxPayable, 'currency');
    setOutput('totalTaxSaved', totalTaxSaved, 'currency');
  }

  function calcUSIRSPaymentPlan() {
    var balance = getInput('taxOwed') || 0;
    var planType = getInput('planType') || 'direct_debit';
    var payment = getInput('monthlyPayment') || 100;

    var fee = 31;
    if (planType === 'short_term') fee = 0;
    else if (planType === 'standard_installment') fee = 130;

    var months = payment > 0 ? Math.ceil(balance / payment) : 0;
    var monthlyFactor = 0.0092;
    var estimatedInterestAndPenalties = Math.round(balance * (months * monthlyFactor * 0.55));
    var totalRepayment = balance + fee + estimatedInterestAndPenalties;

    setOutput('setupFee', fee, 'currency');
    setOutput('monthsToPayoff', months, 'number');
    setOutput('estimatedInterestAndPenalties', estimatedInterestAndPenalties, 'currency');
    setOutput('totalRepayment', totalRepayment, 'currency');
  }

  function calcUSIRSRefundStatus() {
    var method = getInput('filingMethod') || 'efile_dd';
    var days = getInput('daysSinceFiling') || 0;
    var eitc = getInput('claimEITC') || 'no';

    var targetDays = 21;
    if (method === 'efile_check') targetDays = 28;
    else if (method === 'paper_mail') targetDays = 56;
    if (eitc === 'yes') targetDays = Math.max(targetDays, 30);

    var remaining = Math.max(0, targetDays - days);

    setOutput('standardTargetDays', targetDays, 'number');
    setOutput('daysRemaining', remaining, 'number');
  }

  function calculate(shouldScroll) {
    if (!form) return;

    var inputs = form.querySelectorAll('input[required], select[required]');
    var valid = true;
    inputs.forEach(function(input) {
      if ((input.type === 'number' && (!input.value || parseFloat(input.value) <= 0)) ||
          (input.tagName === 'SELECT' && !input.value)) {
        valid = false;
        markInvalid(input);
      } else {
        clearInvalid(input);
      }
    });

    if (!valid) { showError(); return; }
    hideError();

    try {
      if (ruleId === 'united-states-income-tax-federal-income-tax') calcUSFederalIncomeTax();
      else if (ruleId === 'united-states-income-tax-state-income-tax') calcStateTax();
      else if (ruleId === 'united-states-payroll-tax-payroll-tax-calculator') calcFICA();
      else if (ruleId === 'united-states-corporate-tax-corporate-tax-calculator') calcCorporate();
      else if (ruleId === 'united-states-capital-gains-tax-capital-gains-calculator') calcCapitalGains();
      else if (ruleId === 'india-income-tax-income-tax-calculator') calcIndiaIncomeTax();
      else if (ruleId === 'india-gst-gst-calculator') calcGenericVATorGST(getInput('gstRate') || '0.18', getInput('calculationType') || 'exclusive');
      else if (ruleId === 'india-tds-tds-calculator') calcTDS();
      else if (ruleId === 'malaysia-income-tax-income-tax-calculator') calcMYIncomeTax();
      else if (ruleId === 'malaysia-foreign-income-foreign-income-calculator') calcMYForeignIncomeTax();
      else if (ruleId === 'malaysia-rental-income-rental-income-calculator') calcMYRentalIncomeTax();
      else if (ruleId === 'malaysia-sst-sst-calculator') calcSST();
      else if (ruleId === 'malaysia-tax-reliefs-tax-reliefs-calculator') calcMYTaxReliefs();
      else if (ruleId === 'malaysia-tax-filing-tax-filing-calculator') calcMYTaxFiling();
      else if (ruleId === 'malaysia-business-income-business-income-calculator') calcMYBusinessIncomeTax();
      else if (ruleId === 'new-zealand-income-tax-income-tax-calculator') calcNZIncomeTax();
      else if (ruleId === 'new-zealand-gst-gst-calculator') {
        var nzGstType = getInput('gstType') || 'standard';
        var nzRate = (nzGstType === 'zero' || nzGstType === 'exempt') ? 0 : 0.15;
        calcGenericVATorGST(nzRate, getInput('calculationType') || 'exclusive');
      }
      else if (ruleId === 'pakistan-income-tax-income-tax-calculator') calcPKIncomeTax();
      else if (ruleId === 'pakistan-sales-tax-sales-tax-calculator') calcGenericVATorGST(0.18, getInput('calculationType') || 'exclusive');
      else if (ruleId === 'philippines-income-tax-income-tax-calculator') calcPHIncomeTax();
      else if (ruleId === 'philippines-vat-vat-calculator') {
        var phVatType = getInput('vatType') || 'vat';
        var phRate = phVatType === 'percentage_tax' ? 0.03 : (phVatType === 'zero' || phVatType === 'exempt') ? 0 : 0.12;
        calcGenericVATorGST(phRate, getInput('calculationType') || 'exclusive');
      }
      else if (ruleId === 'united-kingdom-income-tax-income-tax-calculator') calcUKIncomeTax();
      else if (ruleId === 'united-kingdom-vat-vat-calculator') calcGenericVATorGST(getInput('vatRate') || '0.20', getInput('calculationType') || 'exclusive');
      else if (ruleId === 'united-kingdom-national-insurance-ni-calculator') calcNIContributions();
      else if (ruleId === 'united-kingdom-vehicle-tax-ev-tax-calculator') calcUKEVTax();
      else if (ruleId === 'hong-kong-salaries-tax-salaries-tax-calculator') calcHKSalariesTax();
      else if (ruleId === 'singapore-income-tax-income-tax-calculator') calcSGIncomeTax();
      else if (ruleId === 'singapore-gst-gst-calculator') calcGenericVATorGST(getInput('gstRate') || '0.09', getInput('calculationType') || 'exclusive');
      else if (ruleId === 'singapore-stamp-duty-stamp-duty-calculator') calcSGStampDuty();
      else if (ruleId === 'singapore-corporate-tax-income-tax-calculator') calcSGCorporateTax();
      else if (ruleId === 'united-states-tax-planning-retirement-contribution-calculator') calcUSRetirementSavings();
      else if (ruleId === 'united-states-tax-planning-tax-savings-estimator') calcUSTaxSavingsEstimator();
      else if (ruleId === 'united-states-irs-support-irs-payment-planner') calcUSIRSPaymentPlan();
      else if (ruleId === 'united-states-irs-support-irs-refund-status') calcUSIRSRefundStatus();
      else if (ruleId === 'indonesia-income-tax-income-tax-calculator') calcIDIncomeTax();
      else if (ruleId === 'indonesia-vat-vat-calculator') calcGenericVATorGST(0.11, getInput('calculationType') || 'exclusive');
      else if (ruleId === 'united-states-income-tax-effective-tax-rate') calcEffectiveRate();
      else if (ruleId === 'united-states-estate-tax-estate-tax-calculator') calcEstateTax();
      else if (ruleId === 'united-states-payroll-tax-fica-calculator') calcFICA();
      else if (ruleId === 'united-states-payroll-tax-self-employment-tax') calcUSSelfEmploymentTax();
      else if (ruleId === 'united-states-corporate-tax-small-business-tax') calcCorporate();
      else if (ruleId === 'united-states-capital-gains-tax-ltcg-calculator') calcCapitalGains();
      else if (ruleId === 'hong-kong-salaries-tax-salary-tax-computation') calcHKSalariesTax();
      else if (ruleId === 'hong-kong-salaries-tax-hk-net-salary-calculator') calcHKSalariesTax();
      else if (ruleId === 'hong-kong-salaries-tax-hong-kong-tax-calculator-for-expats') calcHKSalariesTax();
      else if (ruleId === 'hong-kong-salaries-tax-hong-kong-income-tax-for-foreigners-calculator') calcHKSalariesTax();
      else if (ruleId === 'hong-kong-profits-tax-profits-tax-calculator') calcHKProfitsTax();
      else if (ruleId === 'hong-kong-profits-tax-hk-corporate-tax-calculator') calcHKProfitsTax();
      else if (ruleId === 'hong-kong-profits-tax-profit-tax-computation') calcHKProfitsTax();
      else if (ruleId === 'hong-kong-stamp-duty-hk-property-stamp-duty-calculator') calcHKStampDuty();
      else if (ruleId === 'hong-kong-stamp-duty-stamp-duty-calculator') calcHKStampDuty();
      else if (ruleId === 'hong-kong-stamp-duty-rental-stamp-duty-calculator') calcHKRentalStampDuty();
      else if (ruleId === 'hong-kong-stamp-duty-first-registration-tax-calculator') calcHKFirstRegTax();
      else if (ruleId === 'hong-kong-property-tax-property-tax-calculator') calcHKPropertyTax();
      else if (ruleId === 'hong-kong-property-tax-hk-rental-tax-deduction-calculator') calcHKPropertyTax();
      else if (ruleId === 'pakistan-income-tax-salary-tax-calculator') calcPKIncomeTax();
      else if (ruleId === 'pakistan-income-tax-business-income-tax-calculator') calcPKIncomeTax();
      else if (ruleId === 'pakistan-income-tax-capital-gain-tax-calculator') calcPKCapitalGain();
      else if (ruleId === 'pakistan-sales-tax-gst-calculator') calcGenericVATorGST(0.18, getInput('calculationType') || 'exclusive');
      else if (ruleId === 'pakistan-property-tax-property-tax-calculator') calcPKPropertyTax();
      else if (ruleId === 'pakistan-property-tax-capital-gain-tax-calculator') calcPKCapitalGain();
      else if (ruleId === 'pakistan-property-tax-token-tax-calculator') calcPKTokenTax();
      else if (ruleId === 'pakistan-property-tax-rental-income-tax-calculator') calcPKIncomeTax();
      else if (ruleId === 'pakistan-vehicle-tax-vehicle-tax-calculator') calcPKVehicleTax();
      else if (ruleId === 'pakistan-vehicle-tax-sindh-vehicle-tax-calculator') calcPKSindhVehicleTax();
      else if (ruleId === 'pakistan-vehicle-tax-islamabad-vehicle-tax-calculator') calcPKIslamabadVehicleTax();
      else { hideError(); return; }

      showResults(Boolean(shouldScroll));
      if (shouldScroll && resultWrapper && window.innerWidth < 1024) {
        var isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        resultWrapper.scrollIntoView({ behavior: isReducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
      var liveRegion = document.getElementById('calc-announcement');
      if (liveRegion) liveRegion.textContent = 'Calculation complete. Results updated.';
    } catch(e) { showError(); }
  }

  function reset() {
    if (!form) return;
    form.querySelectorAll('input, select').forEach(function(el) {
      var def = el.getAttribute('data-default-val');
      if (def !== null) el.value = def;
    });
    calculate(false);
  }

  function copyResult() {
    if (!resultDiv) return;
    var text = resultDiv.innerText;
    if (!text) return;
    navigator.clipboard.writeText(text).then(function() {
      var copyTextBtn = document.getElementById('copy-result-text-btn');
      var topCopyBtn = document.getElementById('copy-result-btn');
      var copiedSvg = '<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg> Copied!';
      var defaultSvg = '<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg> Copy';
      if (copyTextBtn) {
        copyTextBtn.innerHTML = copiedSvg;
        setTimeout(function(){ copyTextBtn.innerHTML = defaultSvg; }, 2000);
      }
      if (topCopyBtn) {
        topCopyBtn.innerHTML = copiedSvg;
        setTimeout(function(){ topCopyBtn.innerHTML = defaultSvg; }, 2000);
      }
    }).catch(function() {});
  }

  function shareResult() {
    if (!resultDiv || resultDiv.classList.contains('hidden')) return;
    var text = resultDiv.innerText || '';
    var title = document.title || 'Finsiva Tax Calculator Result';
    var url = window.location.href;
    if (navigator.share) {
      navigator.share({ title: title, text: text, url: url }).catch(function(){});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url + '\n\n' + text).then(function() {
        var btn = document.getElementById('share-btn');
        if (btn) {
          btn.textContent = 'Link copied!';
          setTimeout(function(){ btn.innerHTML = '<svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"/></svg> Share'; }, 2000);
        }
      }).catch(function(){});
    }
  }

  if (calcBtn) calcBtn.addEventListener('click', function() { calculate(true); });
  if (resetBtn) resetBtn.addEventListener('click', reset);

  if (form) {
    form.querySelectorAll('input, select').forEach(function(el) {
      el.addEventListener('input', function() { calculate(false); });
      el.addEventListener('change', function() { calculate(false); });
    });
  }

  document.querySelectorAll('.stepper-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var id = btn.getAttribute('data-step-target');
      var dir = parseFloat(btn.getAttribute('data-step-dir') || '1');
      var input = id ? document.getElementById(id) : null;
      if (!input) return;
      var cur = parseFloat(input.value) || 0;
      var abs = Math.abs(cur);
      var step = abs >= 50000 ? 5000 : abs >= 5000 ? 1000 : abs >= 500 ? 100 : abs >= 50 ? 10 : 1;
      var next = Math.max(0, cur + dir * step);
      input.value = String(next);
      calculate(false);
    });
  });

  var wbCopyBtn = document.getElementById('wb-copy-btn');
  if (wbCopyBtn) {
    wbCopyBtn.addEventListener('click', function() {
      if (!resultDiv) return;
      var copiedLbl = wbCopyBtn.getAttribute('data-copied-label') || 'Copied!';
      var copyLbl = wbCopyBtn.getAttribute('data-copy-label') || 'Copy';
      navigator.clipboard && navigator.clipboard.writeText(resultDiv.innerText).then(function() {
        wbCopyBtn.textContent = copiedLbl;
        setTimeout(function() { wbCopyBtn.textContent = copyLbl; }, 1800);
      }).catch(function(){});
    });
  }

  var pinBtn = document.getElementById('tool-pin-btn');
  if (pinBtn) {
    var pinHref = pinBtn.getAttribute('data-pin-href') || '';
    var pinName = pinBtn.getAttribute('data-pin-name') || '';
    var pinCountry = pinBtn.getAttribute('data-pin-country') || '';
    var lblUnpinned = pinBtn.getAttribute('data-pin-label-unpinned') || 'Pin tool';
    var lblPinned = pinBtn.getAttribute('data-pin-label-pinned') || 'Pinned';
    var pinIcon = document.getElementById('tool-pin-icon');
    var pinLabel = document.getElementById('tool-pin-label');
    function syncPinUI() {
      try {
        var favs = JSON.parse(localStorage.getItem('finsiva_favorite_tools') || '[]');
        var pinned = favs.some(function(f) { return f.href === pinHref; });
        pinBtn.setAttribute('aria-pressed', String(pinned));
        pinBtn.classList.toggle('asli-pill-active', pinned);
        if (pinIcon) pinIcon.textContent = pinned ? '★' : '☆';
        if (pinLabel) pinLabel.textContent = pinned ? lblPinned : lblUnpinned;
      } catch (e) {}
    }
    pinBtn.addEventListener('click', function() {
      try {
        var favs = JSON.parse(localStorage.getItem('finsiva_favorite_tools') || '[]');
        var exists = favs.some(function(f) { return f.href === pinHref; });
        favs = exists
          ? favs.filter(function(f) { return f.href !== pinHref; })
          : [{ href: pinHref, name: pinName, country: pinCountry }].concat(favs).slice(0, 12);
        localStorage.setItem('finsiva_favorite_tools', JSON.stringify(favs));
        syncPinUI();
      } catch (e) {}
    });
    syncPinUI();

    try {
      if (localStorage.getItem('finsiva_track_recent') !== 'off' && pinHref && pinName) {
        var rec = JSON.parse(localStorage.getItem('finsiva_recent_tools') || '[]')
          .filter(function(r) { return r.href !== pinHref; });
        rec.unshift({ href: pinHref, name: pinName, country: pinCountry });
        localStorage.setItem('finsiva_recent_tools', JSON.stringify(rec.slice(0, 6)));
      }
    } catch (e) {}
  }

  var wbTabs = Array.prototype.slice.call(document.querySelectorAll('.wb-tablist [role="tab"]'));
  function activateWbTab(tabEl, focusTab) {
    wbTabs.forEach(function(t) {
      var isSel = t === tabEl;
      t.setAttribute('aria-selected', String(isSel));
      t.setAttribute('tabindex', isSel ? '0' : '-1');
      t.classList.toggle('wb-tab--active', isSel);
      var panelId = t.getAttribute('aria-controls');
      var panel = panelId ? document.getElementById(panelId) : null;
      if (panel) panel.hidden = !isSel;
    });
    if (focusTab && tabEl) tabEl.focus();
  }
  wbTabs.forEach(function(tab, idx) {
    tab.addEventListener('click', function() { activateWbTab(tab, false); });
    tab.addEventListener('keydown', function(e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        var nextIdx = idx;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % wbTabs.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + wbTabs.length) % wbTabs.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = wbTabs.length - 1;
        activateWbTab(wbTabs[nextIdx], true);
      }
    });
  });

  var pPrint = document.getElementById('premium-print-btn');
  if (pPrint) pPrint.addEventListener('click', function() { window.print(); });
  var pCopy = document.getElementById('premium-copy-btn');
  if (pCopy) pCopy.addEventListener('click', copyPremiumResult);
  var pPdf = document.getElementById('premium-pdf-btn');
  if (pPdf) pPdf.addEventListener('click', function() { window.print(); });
  var pShare = document.getElementById('premium-share-btn');
  if (pShare) pShare.addEventListener('click', sharePremiumResult);

  if (ruleId) {
    calculate(false);
  }

  var copyTextBtn = document.getElementById('copy-result-text-btn');
  if (copyTextBtn) copyTextBtn.addEventListener('click', copyResult);
  if (copyResultBtn) copyResultBtn.addEventListener('click', copyResult);
  if (shareBtn) shareBtn.addEventListener('click', shareResult);
})();
