const STORAGE_KEY = 'investmentStrategyPlan';

const presets = {
  sleepWell: { riskSlider: 25, riskLabel: 'low', portfolioType: 'conservative', amount: 50000 },
  balanced: { riskSlider: 55, riskLabel: 'moderate', portfolioType: 'moderate', amount: 100000 },
  growth: { riskSlider: 80, riskLabel: 'high', portfolioType: 'aggressive', amount: 50000 },
  yolo: { riskSlider: 90, riskLabel: 'high', portfolioType: 'speculative', amount: 10000 }
};

const riskHelperCopy = {
  low: 'Preserve wealth, minimize big drawdowns.',
  moderate: 'Balanced between growth and stability.',
  high: 'Maximize growth, tolerate big swings.'
};

const portfolioTypeCopy = {
  conservative: 'More stability, smaller swings.',
  moderate: 'Blend of growth and safety.',
  aggressive: 'Chases higher returns, accepts volatility.',
  speculative: 'High-risk, high-reward, not for money you need soon.'
};

const baseBucketTemplates = {
  conservative: { 'Core Index': 60, 'Growth / Speculative': 10, 'Stability / Cashflow': 30 },
  moderate: { 'Core Index': 50, 'Growth / Speculative': 20, 'Stability / Cashflow': 30 },
  aggressive: { 'Core Index': 40, 'Growth / Speculative': 50, 'Stability / Cashflow': 10 },
  speculative: { 'Core Index': 20, 'Growth / Speculative': 70, 'Stability / Cashflow': 10 }
};

const bucketDescriptions = {
  'Core Index': 'Your engine – where most of your long-term growth comes from.',
  'Growth / Speculative': 'Your accelerator – higher upside, bigger swings.',
  'Stability / Cashflow': 'Your seatbelt – reduces volatility and adds income.'
};

const bucketOrder = ['Core Index', 'Growth / Speculative', 'Stability / Cashflow'];

const assetCategories = [
  {
    id: 'core-sp500',
    bucket: 'Core Index',
    categoryName: 'S&P 500 Index',
    percentOfBucket: 40,
    description: 'Broad U.S. market backbone with ultra-low fees.',
    roleTag: 'Core engine',
    primaryHoldings: [
      {
        ticker: 'VOO',
        displayName: 'VOO – Vanguard S&P 500 ETF',
        share: 1,
        reason: 'Tracks 500 leading U.S. companies at a 0.03% fee.',
        feeNote: '0.03% expense ratio',
        riskNote: 'Core holding'
      }
    ],
    alternatives: [
      { ticker: 'SPY', displayName: 'SPY – SPDR S&P 500 ETF', note: 'Deep liquidity, slightly higher fee.' },
      { ticker: 'IVV', displayName: 'IVV – iShares Core S&P 500 ETF', note: 'Low fee alternative with tax efficiency.' }
    ],
    allowedPortfolioTypes: ['conservative', 'moderate', 'aggressive', 'speculative']
  },
  {
    id: 'core-international',
    bucket: 'Core Index',
    categoryName: 'Total International Stock',
    percentOfBucket: 30,
    description: 'Diversifies beyond the U.S. across developed and emerging markets.',
    roleTag: 'Global diversifier',
    primaryHoldings: [
      {
        ticker: 'VXUS',
        displayName: 'VXUS – Vanguard Total International ETF',
        share: 1,
        reason: 'Covers 7,000+ non-U.S. stocks for broad diversification.',
        riskNote: 'Higher currency swings vs. U.S.'
      }
    ],
    alternatives: [
      { ticker: 'IXUS', displayName: 'IXUS – iShares Core MSCI Total Intl ETF', note: 'Similar exposure with strong liquidity.' }
    ],
    allowedPortfolioTypes: ['conservative', 'moderate', 'aggressive', 'speculative']
  },
  {
    id: 'core-total-market',
    bucket: 'Core Index',
    categoryName: 'Total U.S. Market',
    percentOfBucket: 20,
    description: 'Adds mid- and small-cap exposure to complement the S&P 500.',
    roleTag: 'Core engine',
    primaryHoldings: [
      {
        ticker: 'VTI',
        displayName: 'VTI – Vanguard Total Stock Market ETF',
        share: 1,
        reason: 'Covers the entire U.S. market in a single fund.',
        feeNote: '0.03% expense ratio'
      }
    ],
    alternatives: [
      { ticker: 'ITOT', displayName: 'ITOT – iShares Core S&P Total U.S. Stock ETF', note: 'Broad U.S. exposure alternative.' }
    ],
    allowedPortfolioTypes: ['moderate', 'aggressive', 'speculative']
  },
  {
    id: 'core-small-cap-value',
    bucket: 'Core Index',
    categoryName: 'U.S. Small-Cap Value Tilt',
    percentOfBucket: 10,
    description: 'Historical tilt toward undervalued smaller companies.',
    roleTag: 'Growth tilt',
    primaryHoldings: [
      {
        ticker: 'VBR',
        displayName: 'VBR – Vanguard Small-Cap Value ETF',
        share: 1,
        reason: 'Boosts factor exposure for long-term return premium.',
        riskNote: 'More volatile than broad market.'
      }
    ],
    alternatives: [
      { ticker: 'AVUV', displayName: 'AVUV – Avantis U.S. Small Cap Value ETF', note: 'Active-quant tilt with slightly higher fee.' }
    ],
    allowedPortfolioTypes: ['moderate', 'aggressive', 'speculative']
  },
  {
    id: 'growth-nasdaq',
    bucket: 'Growth / Speculative',
    categoryName: 'NASDAQ 100 Tech Leaders',
    percentOfBucket: 28,
    description: 'Mega-cap technology and innovative companies driving growth.',
    roleTag: 'Growth tilt',
    primaryHoldings: [
      {
        ticker: 'QQQM',
        displayName: 'QQQM – Invesco NASDAQ 100 ETF',
        share: 1,
        reason: 'Tech-forward exposure with a lower fee than QQQ.',
        riskNote: 'Expect larger swings tied to tech earnings.'
      }
    ],
    alternatives: [
      { ticker: 'QQQ', displayName: 'QQQ – Invesco QQQ Trust', note: 'Highly liquid classic NASDAQ 100 tracker.' }
    ],
    allowedPortfolioTypes: ['moderate', 'aggressive', 'speculative']
  },
  {
    id: 'growth-midcap',
    bucket: 'Growth / Speculative',
    categoryName: 'U.S. Mid-Cap Innovators',
    percentOfBucket: 17,
    description: 'Mid-sized companies with room to grow beyond mega-cap tech.',
    roleTag: 'Growth tilt',
    primaryHoldings: [
      {
        ticker: 'VOEG',
        displayName: 'VOEG – Vanguard S&P Mid-Cap 400 Growth ETF',
        share: 1,
        reason: 'Balances growth potential with diversified sector exposure.'
      }
    ],
    alternatives: [
      { ticker: 'IJT', displayName: 'IJT – iShares S&P Small-Cap 600 Growth ETF', note: 'Adds smaller growth companies with higher volatility.' }
    ],
    allowedPortfolioTypes: ['moderate', 'aggressive', 'speculative']
  },
  {
    id: 'growth-emerging',
    bucket: 'Growth / Speculative',
    categoryName: 'Emerging Markets Leaders',
    percentOfBucket: 20,
    description: 'Exposure to faster-growing economies outside the U.S.',
    roleTag: 'Global diversifier',
    primaryHoldings: [
      {
        ticker: 'IEMG',
        displayName: 'IEMG – iShares Core MSCI Emerging Markets ETF',
        share: 1,
        reason: 'Broad coverage of emerging markets with low costs.',
        riskNote: 'Higher political and currency risk.'
      }
    ],
    alternatives: [
      { ticker: 'VWO', displayName: 'VWO – Vanguard FTSE Emerging Markets ETF', note: 'Similar diversified exposure with low fee.' }
    ],
    allowedPortfolioTypes: ['moderate', 'aggressive', 'speculative']
  },
  {
    id: 'growth-innovation',
    bucket: 'Growth / Speculative',
    categoryName: 'Thematic Innovation Sleeve',
    percentOfBucket: 15,
    description: 'Small allocation to disruptive themes for upside optionality.',
    roleTag: 'Moonshot',
    primaryHoldings: [
      {
        ticker: 'ARKK',
        displayName: 'ARKK – ARK Innovation ETF',
        share: 1,
        reason: 'Concentrated bet on breakthrough technologies.',
        riskNote: 'Very high volatility; size carefully.'
      }
    ],
    alternatives: [
      { ticker: 'QTUM', displayName: 'QTUM – Defiance Quantum & AI ETF', note: 'Focuses on AI and quantum computing themes.' },
      { ticker: 'WCLD', displayName: 'WCLD – WisdomTree Cloud Computing ETF', note: 'Pure-play cloud software tilt.' }
    ],
    allowedPortfolioTypes: ['aggressive', 'speculative'],
    isOptional: true
  },
  {
    id: 'growth-crypto',
    bucket: 'Growth / Speculative',
    categoryName: 'Core Crypto Tilt',
    percentOfBucket: 12,
    description: 'Limited exposure to established digital assets for asymmetric upside.',
    roleTag: 'Moonshot',
    primaryHoldings: [
      {
        ticker: 'BTC',
        displayName: 'BTC – Bitcoin',
        share: 0.7,
        reason: 'Digital scarcity thesis; potential store of value.',
        riskNote: 'Extreme volatility; limit position size.'
      },
      {
        ticker: 'ETH',
        displayName: 'ETH – Ethereum',
        share: 0.3,
        reason: 'Smart contract leader powering decentralized apps.',
        riskNote: 'High volatility and regulatory uncertainty.'
      }
    ],
    alternatives: [
      { ticker: 'GBTC', displayName: 'GBTC – Grayscale Bitcoin Trust', note: 'For accounts without direct crypto access; higher fees.' },
      { ticker: 'ETHX', displayName: 'ETHX – 21Shares Ethereum ETF', note: 'Spot ETF access to Ethereum in brokerage accounts.' }
    ],
    allowedPortfolioTypes: ['aggressive', 'speculative'],
    isOptional: true,
    contributesToCrypto: true
  },
  {
    id: 'growth-clean-energy',
    bucket: 'Growth / Speculative',
    categoryName: 'Global Clean Energy',
    percentOfBucket: 8,
    description: 'Diversified exposure to renewable power and infrastructure.',
    roleTag: 'Growth tilt',
    primaryHoldings: [
      {
        ticker: 'ICLN',
        displayName: 'ICLN – iShares Global Clean Energy ETF',
        share: 1,
        reason: 'Captures solar, wind, and utility players benefiting from decarbonization.'
      }
    ],
    alternatives: [
      { ticker: 'TAN', displayName: 'TAN – Invesco Solar ETF', note: 'Pure solar exposure with higher volatility.' }
    ],
    allowedPortfolioTypes: ['moderate', 'aggressive', 'speculative'],
    isOptional: true
  },
  {
    id: 'stability-total-bond',
    bucket: 'Stability / Cashflow',
    categoryName: 'Total Bond Market',
    percentOfBucket: 35,
    description: 'Broad basket of U.S. investment-grade bonds for ballast.',
    roleTag: 'Seatbelt / Stability',
    primaryHoldings: [
      {
        ticker: 'BND',
        displayName: 'BND – Vanguard Total Bond Market ETF',
        share: 1,
        reason: 'Covers Treasuries and corporates with moderate duration.',
        riskNote: 'Sensitive to interest rate changes.'
      }
    ],
    alternatives: [
      { ticker: 'AGG', displayName: 'AGG – iShares Core U.S. Aggregate Bond ETF', note: 'Similar exposure with strong liquidity.' }
    ],
    allowedPortfolioTypes: ['conservative', 'moderate', 'aggressive', 'speculative']
  },
  {
    id: 'stability-treasuries',
    bucket: 'Stability / Cashflow',
    categoryName: 'Short-Term Treasuries',
    percentOfBucket: 25,
    description: 'Very low-risk government bonds, behave almost like cash.',
    roleTag: 'Seatbelt / Stability',
    primaryHoldings: [
      {
        ticker: 'VGSH',
        displayName: 'VGSH – Vanguard Short-Term Treasury ETF',
        share: 1,
        reason: 'Keeps interest rate risk low while preserving capital.',
        riskNote: 'Lower yield but high safety.'
      }
    ],
    alternatives: [
      { ticker: 'SHY', displayName: 'SHY – iShares 1-3 Year Treasury ETF', note: 'Similar short-term Treasury exposure.' }
    ],
    allowedPortfolioTypes: ['conservative', 'moderate']
  },
  {
    id: 'stability-dividend',
    bucket: 'Stability / Cashflow',
    categoryName: 'Dividend Stock Income',
    percentOfBucket: 25,
    description: 'High-quality dividend payers for cashflow and moderate growth.',
    roleTag: 'Income',
    primaryHoldings: [
      {
        ticker: 'SCHD',
        displayName: 'SCHD – Schwab U.S. Dividend Equity ETF',
        share: 1,
        reason: 'Focuses on financially strong dividend growers.',
        riskNote: 'Equity risk remains; expect drawdowns.'
      }
    ],
    alternatives: [
      { ticker: 'VIG', displayName: 'VIG – Vanguard Dividend Appreciation ETF', note: 'Dividend growers tilt with lower yield.' }
    ],
    allowedPortfolioTypes: ['conservative', 'moderate', 'aggressive']
  },
  {
    id: 'stability-reit',
    bucket: 'Stability / Cashflow',
    categoryName: 'Real Estate Income (REITs)',
    percentOfBucket: 15,
    description: 'Real estate investment trusts – companies that own property and pay rent-based income.',
    roleTag: 'Income',
    primaryHoldings: [
      {
        ticker: 'VNQ',
        displayName: 'VNQ – Vanguard Real Estate ETF',
        share: 1,
        reason: 'Diversified U.S. property exposure with attractive yield.',
        riskNote: 'Sensitive to interest rates and property cycles.'
      }
    ],
    alternatives: [
      { ticker: 'SCHH', displayName: 'SCHH – Schwab U.S. REIT ETF', note: 'Low-fee REIT exposure alternative.' }
    ],
    allowedPortfolioTypes: ['moderate', 'aggressive', 'speculative']
  }
];

let chartInstance = null;
let currentPlan = null;

const dom = {
  riskSlider: document.getElementById('risk-slider'),
  riskSelect: document.getElementById('risk-select'),
  riskHelper: document.getElementById('risk-helper'),
  portfolioType: document.getElementById('portfolio-type'),
  portfolioHelper: document.getElementById('portfolio-helper'),
  amountSlider: document.getElementById('amount-slider'),
  amountInput: document.getElementById('amount-input'),
  inputForm: document.getElementById('input-form'),
  screens: document.querySelectorAll('.screen'),
  stepButtons: document.querySelectorAll('.step'),
  bucketCards: document.getElementById('bucket-cards'),
  bucketChart: document.getElementById('bucket-chart'),
  riskScore: document.getElementById('risk-score'),
  riskScoreDescription: document.getElementById('risk-score-description'),
  riskMarker: document.getElementById('risk-marker'),
  comparisonToggle: document.getElementById('compare-toggle'),
  comparison: document.getElementById('comparison'),
  bucketBreakdown: document.getElementById('bucket-breakdown'),
  checklist: document.getElementById('checklist'),
  positionCount: document.getElementById('position-count'),
  positionWarning: document.getElementById('position-warning'),
  copyPlan: document.getElementById('copy-plan'),
  startNewPlan: document.getElementById('start-new-plan'),
  welcomeBanner: document.getElementById('welcome-back'),
  continuePlan: document.getElementById('continue-plan'),
  dismissPlan: document.getElementById('dismiss-plan')
};

document.querySelectorAll('.preset-card').forEach((card) => {
  card.addEventListener('click', () => applyPreset(card.dataset.preset));
});

dom.riskSlider.addEventListener('input', () => {
  const label = getRiskLabelFromSlider(dom.riskSlider.value);
  dom.riskSelect.value = label;
  dom.riskHelper.textContent = riskHelperCopy[label];
});

dom.riskSelect.addEventListener('change', () => {
  const presetValue = { low: 20, moderate: 55, high: 85 }[dom.riskSelect.value];
  dom.riskSlider.value = presetValue;
  dom.riskHelper.textContent = riskHelperCopy[dom.riskSelect.value];
});

dom.portfolioType.addEventListener('change', () => {
  dom.portfolioHelper.textContent = portfolioTypeCopy[dom.portfolioType.value];
});

dom.amountSlider.addEventListener('input', () => {
  dom.amountInput.value = dom.amountSlider.value;
});

dom.amountInput.addEventListener('input', () => {
  const clean = clamp(dom.amountInput.value, 1000, 2000000);
  dom.amountInput.value = clean;
  dom.amountSlider.value = clean;
});

dom.inputForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const inputs = gatherInputs();
  if (!inputs) return;
  const plan = buildPlan(inputs);
  currentPlan = plan;
  persistPlan(plan);
  renderPlan(plan);
  goToScreen('overview-screen');
  dom.welcomeBanner.classList.add('hidden');
});

dom.stepButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const target = button.dataset.target;
    if (!currentPlan && target !== 'input-screen') return;
    goToScreen(target);
  });
});

dom.comparisonToggle.addEventListener('change', () => {
  dom.comparison.classList.toggle('hidden', !dom.comparisonToggle.checked);
});

dom.copyPlan.addEventListener('click', async () => {
  if (!currentPlan) return;
  const text = buildPlainTextPlan(currentPlan);
  try {
    await navigator.clipboard.writeText(text);
    dom.copyPlan.textContent = 'Copied!';
    setTimeout(() => (dom.copyPlan.textContent = 'Copy plan to clipboard'), 2000);
  } catch (err) {
    console.error('Clipboard copy failed', err);
    dom.copyPlan.textContent = 'Copy unavailable';
  }
});

dom.startNewPlan.addEventListener('click', resetPlan);
dom.dismissPlan.addEventListener('click', resetPlan);

dom.continuePlan.addEventListener('click', () => {
  const stored = loadPlan();
  if (stored) {
    currentPlan = stored;
    hydrateInputs(stored.inputs);
    renderPlan(stored);
    goToScreen('overview-screen');
  }
  dom.welcomeBanner.classList.add('hidden');
});

init();

function init() {
  const stored = loadPlan();
  if (stored) {
    currentPlan = stored;
    hydrateInputs(stored.inputs);
    dom.welcomeBanner.classList.remove('hidden');
  }
  dom.portfolioHelper.textContent = portfolioTypeCopy[dom.portfolioType.value];
}

function applyPreset(presetKey) {
  const preset = presets[presetKey];
  if (!preset) return;
  dom.riskSlider.value = preset.riskSlider;
  dom.riskSelect.value = preset.riskLabel;
  dom.riskHelper.textContent = riskHelperCopy[preset.riskLabel];
  dom.portfolioType.value = preset.portfolioType;
  dom.portfolioHelper.textContent = portfolioTypeCopy[preset.portfolioType];
  dom.amountSlider.value = preset.amount;
  dom.amountInput.value = preset.amount;
}

function gatherInputs() {
  const totalAmount = Number(dom.amountInput.value);
  if (!Number.isFinite(totalAmount) || totalAmount < 1000) {
    dom.amountInput.focus();
    return null;
  }

  const riskLevel = Number(dom.riskSlider.value);
  const riskLabel = getRiskLabelFromSlider(riskLevel);
  const portfolioType = dom.portfolioType.value;
  return {
    totalAmount,
    riskLevel,
    riskLabel,
    portfolioType,
    monthlyContribution: document.getElementById('monthly-contribution').value,
    currentHoldings: document.getElementById('current-holdings').value
  };
}

function buildPlan(inputs) {
  const base = baseBucketTemplates[inputs.portfolioType];
  const adjustedBuckets = adjustBuckets({ ...base }, inputs.riskLevel);
  const buckets = bucketOrder.map((name) => {
    const percent = adjustedBuckets[name];
    return {
      name,
      percent,
      amount: inputs.totalAmount * (percent / 100),
      description: bucketDescriptions[name]
    };
  });

  const categories = buildCategories(inputs, adjustedBuckets);
  const cryptoPercent = categories
    .filter((cat) => cat.contributesToCrypto)
    .reduce((sum, cat) => sum + cat.percentOfTotal, 0);

  const riskScoreBase = adjustedBuckets['Growth / Speculative'] * 0.7 + adjustedBuckets['Core Index'] * 0.3;
  const riskScore = clamp(Math.round(riskScoreBase + cryptoPercent * 1.2), 0, 100);
  const riskDescriptor = describeRiskScore(riskScore);

  const checklist = categories.flatMap((cat) =>
    cat.primaryHoldings.map((holding) => ({
      ticker: holding.ticker,
      displayName: holding.displayName,
      percent: holding.percent,
      amount: holding.amount,
      reason: holding.reason,
      roleTag: cat.roleTag
    }))
  );

  return {
    inputs,
    buckets,
    categories,
    riskScore,
    riskDescriptor,
    checklist
  };
}

function adjustBuckets(buckets, riskLevel) {
  const shiftLow = riskLevel <= 35 ? (riskLevel < 20 ? 10 : 7) : 0;
  if (shiftLow && buckets['Growth / Speculative'] >= shiftLow + 5) {
    buckets['Growth / Speculative'] -= shiftLow;
    buckets['Stability / Cashflow'] += shiftLow;
  }

  const shiftHigh = riskLevel >= 71 ? (riskLevel > 85 ? 10 : 7) : 0;
  if (shiftHigh && buckets['Stability / Cashflow'] >= shiftHigh + 2) {
    buckets['Stability / Cashflow'] -= shiftHigh;
    buckets['Growth / Speculative'] += shiftHigh;
  }

  const total = Object.values(buckets).reduce((sum, value) => sum + value, 0);
  const diff = Math.round((100 - total) * 100) / 100;
  buckets['Core Index'] = Math.round((buckets['Core Index'] + diff) * 100) / 100;
  return buckets;
}

function buildCategories(inputs, adjustedBuckets) {
  const filtered = assetCategories.filter((category) => {
    if (category.allowedPortfolioTypes && !category.allowedPortfolioTypes.includes(inputs.portfolioType)) {
      return false;
    }
    if (category.isOptional && inputs.riskLabel === 'low') {
      return false;
    }
    return true;
  });

  const grouped = filtered.reduce((acc, category) => {
    acc[category.bucket] = acc[category.bucket] || [];
    acc[category.bucket].push(category);
    return acc;
  }, {});

  const results = [];

  Object.entries(grouped).forEach(([bucket, categories]) => {
    const totalWeight = categories.reduce((sum, category) => sum + category.percentOfBucket, 0) || 1;
    const scale = 100 / totalWeight;
    const bucketPercent = adjustedBuckets[bucket] ?? 0;

    categories.forEach((category) => {
      const normalizedBucketShare = category.percentOfBucket * scale;
      const percentOfTotal = roundTo(bucketPercent * (normalizedBucketShare / 100));
      const amount = inputs.totalAmount * (percentOfTotal / 100);
      const primaryHoldings = category.primaryHoldings.map((holding) => ({
        ...holding,
        percent: roundTo(percentOfTotal * holding.share),
        amount: amount * holding.share
      }));
      results.push({
        ...category,
        bucketPercent,
        percentOfTotal,
        amount,
        primaryHoldings
      });
    });
  });

  return results.filter((category) => category.percentOfTotal > 0);
}

function renderPlan(plan) {
  renderBuckets(plan.buckets);
  renderRisk(plan.riskScore, plan.inputs.riskLabel, plan.riskDescriptor);
  renderComparison(plan);
  renderBreakdown(plan.categories);
  renderChecklist(plan.checklist);
  updateChart(plan.buckets);
  currentPlan = plan;
}

function renderBuckets(buckets) {
  dom.bucketCards.innerHTML = '';
  buckets.forEach((bucket) => {
    const card = document.createElement('article');
    card.className = 'bucket-card';
    card.innerHTML = `
      <h3>${bucket.name}<span>${formatPercent(bucket.percent)} · ${formatCurrency(bucket.amount)}</span></h3>
      <p>${bucket.description}</p>
    `;
    dom.bucketCards.appendChild(card);
  });
}

function renderRisk(score, riskLabel, descriptor) {
  dom.riskScore.textContent = `${score} / 100 – ${capitalize(riskLabel)}`;
  dom.riskScoreDescription.textContent = descriptor;
  const markerPosition = clamp(score, 0, 100);
  dom.riskMarker.style.left = `${markerPosition}%`;
}

function renderComparison(plan) {
  const conservative = baseBucketTemplates.conservative;
  updateComparisonBar('conservative', conservative);
  const current = Object.fromEntries(plan.buckets.map((bucket) => [bucket.name, bucket.percent]));
  updateComparisonBar('current', current);
}

function updateComparisonBar(type, data) {
  const bar = dom.comparison.querySelector(`.bar[data-type='${type}']`);
  if (!bar) return;
  bar.innerHTML = '';
  let offset = 0;
  bucketOrder.forEach((bucket) => {
    const width = data[bucket] ?? 0;
    const span = document.createElement('span');
    span.style.left = `${offset}%`;
    span.style.width = `${width}%`;
    span.className = bucket === 'Core Index' ? 'core' : bucket === 'Growth / Speculative' ? 'growth' : 'stability';
    if (width > 0) {
      const label = document.createElement('span');
      label.className = 'label';
      label.style.left = `${offset + width / 2}%`;
      label.style.transform = 'translateX(-50%)';
      label.textContent = `${Math.round(width)}%`;
      bar.appendChild(label);
    }
    bar.appendChild(span);
    offset += width;
  });
}

function renderBreakdown(categories) {
  dom.bucketBreakdown.innerHTML = '';
  bucketOrder.forEach((bucketName) => {
    const bucketCategories = categories.filter((cat) => cat.bucket === bucketName);
    if (!bucketCategories.length) return;

    const section = document.createElement('div');
    section.className = 'bucket-section';
    if (bucketName === 'Core Index') section.classList.add('open');

    const summary = document.createElement('button');
    summary.className = 'bucket-summary';
    summary.innerHTML = `
      <div>
        <h3>${bucketName}</h3>
        <span>${bucketDescriptions[bucketName]}</span>
      </div>
      <div>${formatPercent(bucketCategories.reduce((sum, cat) => sum + cat.percentOfTotal, 0))} · ${formatCurrency(bucketCategories.reduce((sum, cat) => sum + cat.amount, 0))}</div>
    `;
    summary.addEventListener('click', () => {
      section.classList.toggle('open');
    });

    const details = document.createElement('div');
    details.className = 'bucket-details';

    bucketCategories.forEach((category) => {
      const card = document.createElement('article');
      card.className = 'category-card';
      card.innerHTML = `
        <div class="category-header">
          <div>
            <h4 title="${category.description}">${category.categoryName}</h4>
            <span class="role-tag">${category.roleTag}</span>
          </div>
          <div>${formatPercent(category.percentOfTotal)} · ${formatCurrency(category.amount)}</div>
        </div>
        <div class="category-body">
          ${category.primaryHoldings
            .map(
              (holding) => `
                <div>
                  <strong>${holding.displayName}</strong>
                  <div>${formatPercent(holding.percent)} · ${formatCurrency(holding.amount)}</div>
                  <p>${holding.reason}${holding.feeNote ? ` · ${holding.feeNote}` : ''}${holding.riskNote ? ` · ${holding.riskNote}` : ''}</p>
                </div>
              `
            )
            .join('')}
        </div>
      `;

      if (category.alternatives && category.alternatives.length) {
        const toggle = document.createElement('button');
        toggle.className = 'alternatives-toggle';
        toggle.type = 'button';
        toggle.textContent = `Show alternatives (${category.alternatives.length})`;
        toggle.addEventListener('click', () => {
          const showing = card.classList.toggle('show-alternatives');
          toggle.textContent = `${showing ? 'Hide' : 'Show'} alternatives (${category.alternatives.length})`;
        });

        const altList = document.createElement('div');
        altList.className = 'alternatives';
        altList.innerHTML = category.alternatives
          .map((alt) => `<div><strong>${alt.ticker}</strong> – ${alt.displayName}<br /><span>${alt.note || ''}</span></div>`)
          .join('');

        card.appendChild(toggle);
        card.appendChild(altList);
      }

      details.appendChild(card);
    });

    section.appendChild(summary);
    section.appendChild(details);
    dom.bucketBreakdown.appendChild(section);
  });
}

function renderChecklist(checklist) {
  dom.checklist.innerHTML = '';
  checklist.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'checklist-item';
    const checkboxId = `item-${item.ticker}-${Math.random().toString(36).slice(2, 6)}`;
    li.innerHTML = `
      <input type="checkbox" id="${checkboxId}" />
      <label for="${checkboxId}">
        <span><strong>${formatPercent(item.percent)} (${formatCurrency(item.amount)}) → ${item.displayName}</strong></span>
        <span class="helper">${item.reason} · Role: ${item.roleTag}</span>
      </label>
    `;
    dom.checklist.appendChild(li);
  });

  const positionTotal = checklist.length;
  dom.positionCount.textContent = `Total number of positions: ${positionTotal}`;
  if (positionTotal > 15) {
    dom.positionWarning.textContent = 'Most investors don\'t need more than ~10–15 positions to be well diversified. Too many can be hard to manage.';
    dom.positionWarning.classList.remove('hidden');
  } else {
    dom.positionWarning.classList.add('hidden');
  }
}

function updateChart(buckets) {
  const labels = buckets.map((bucket) => bucket.name);
  const data = buckets.map((bucket) => bucket.percent);
  const colors = ['#6366f1', '#22d3ee', '#34d399'];

  if (chartInstance) {
    chartInstance.data.labels = labels;
    chartInstance.data.datasets[0].data = data;
    chartInstance.update();
    return;
  }

  chartInstance = new Chart(dom.bucketChart, {
    type: 'pie',
    data: {
      labels,
      datasets: [
        {
          data,
          backgroundColor: colors,
          borderWidth: 0
        }
      ]
    },
    options: {
      plugins: {
        legend: {
          labels: {
            color: '#cbd5f5',
            font: { family: 'Inter', size: 14 }
          }
        }
      }
    }
  });
}

function buildPlainTextPlan(plan) {
  const lines = [];
  lines.push(`Investment Strategy Builder Plan`);
  lines.push(`Total portfolio: ${formatCurrency(plan.inputs.totalAmount)}`);
  lines.push(`Risk level: ${plan.inputs.riskLabel} (${plan.riskScore} / 100)`);
  lines.push('');
  lines.push('Buckets:');
  plan.buckets.forEach((bucket) => {
    lines.push(`- ${bucket.name}: ${bucket.percent}% (${formatCurrency(bucket.amount)})`);
  });
  lines.push('');
  lines.push('Shopping list:');
  plan.checklist.forEach((item) => {
    lines.push(`- ${formatPercent(item.percent)} (${formatCurrency(item.amount)}) → ${item.displayName} // ${item.reason}`);
  });
  lines.push('');
  lines.push('Behavioral rules:');
  lines.push('• Rebalance every 6–12 months.');
  lines.push("• Keep risky assets under 10% each.");
  lines.push('• Maintain 3–6 months of cash outside this portfolio.');
  return lines.join('\n');
}

function goToScreen(id) {
  dom.screens.forEach((screen) => {
    screen.classList.toggle('hidden', screen.id !== id);
  });
  dom.stepButtons.forEach((button) => {
    button.classList.toggle('active', button.dataset.target === id);
  });
}

function persistPlan(plan) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
  } catch (error) {
    console.error('Failed to persist plan', error);
  }
}

function loadPlan() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error('Failed to load plan', error);
    return null;
  }
}

function hydrateInputs(inputs) {
  dom.riskSlider.value = inputs.riskLevel;
  dom.riskSelect.value = inputs.riskLabel;
  dom.riskHelper.textContent = riskHelperCopy[inputs.riskLabel];
  dom.portfolioType.value = inputs.portfolioType;
  dom.portfolioHelper.textContent = portfolioTypeCopy[inputs.portfolioType];
  dom.amountSlider.value = inputs.totalAmount;
  dom.amountInput.value = inputs.totalAmount;
  const monthly = document.getElementById('monthly-contribution');
  const holdings = document.getElementById('current-holdings');
  if (monthly) monthly.value = inputs.monthlyContribution || '';
  if (holdings) holdings.value = inputs.currentHoldings || '';
}

function resetPlan() {
  localStorage.removeItem(STORAGE_KEY);
  currentPlan = null;
  goToScreen('input-screen');
  dom.stepButtons.forEach((button, index) => {
    button.classList.toggle('active', index === 0);
  });
  dom.welcomeBanner.classList.add('hidden');
}

function getRiskLabelFromSlider(value) {
  const numeric = Number(value);
  if (numeric <= 35) return 'low';
  if (numeric <= 70) return 'moderate';
  return 'high';
}

function describeRiskScore(score) {
  if (score <= 30) {
    return 'Conservative profile – smaller ups and downs.';
  }
  if (score <= 70) {
    return 'Balanced profile – moderate volatility with growth focus.';
  }
  return 'Aggressive profile – expect large drawdowns during bad markets.';
}

function clamp(value, min, max) {
  const num = Number(value);
  if (Number.isNaN(num)) return min;
  return Math.min(Math.max(num, min), max);
}

function roundTo(value) {
  return Math.round(value * 100) / 100;
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(value);
}

function formatPercent(value) {
  return `${roundTo(value)}%`;
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
