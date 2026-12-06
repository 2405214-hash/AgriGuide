
import './style.css'

document.querySelector('#app').innerHTML = `
  <aside class="sidebar">
    <a href="#" class="brand">
      <span class="brand-mark">✳</span>
      <span>Agri<span>Guide</span></span>
    </a>

    <div class="side-label">WORKSPACE</div>
    <nav class="side-nav">
      <a href="#dashboard" class="side-link active"><span>▦</span> Dashboard</a>
      <a href="#agents" class="side-link"><span>✳</span> AI Agents</a>
      <a href="#crop-detection" class="side-link"><span>♧</span> Crop Detection</a>
      <a href="#about" class="side-link"><span>▤</span> About AgriGuide</a>
    </nav>

    <div class="sidebar-bottom">
      <div class="sidebar-note">
        <span>🌱</span>
        <strong>Smarter farming starts here.</strong>
        <p>Explore tools designed to support agricultural decisions.</p>
      </div>
      <a href="#about" class="side-link"><span>⚙</span> About project</a>
      <div class="sidebar-version">AGRIGUIDE · PROTOTYPE</div>
    </div>
  </aside>

  <div class="main-area" id="dashboard">
    <header class="topbar">
      <div>
        <span class="topbar-label">YOUR AGRICULTURE WORKSPACE</span>
        <h1>Good day! <span>🌿</span></h1>
        <p>Welcome to your AgriGuide dashboard.</p>
      </div>
      <div class="topbar-right">
        <span class="prototype-pill"><i></i> AgriGuide Workspace</span>
        <div class="profile">
          <span class="profile-avatar">A</span>
          <div><strong>AgriGuide</strong><small>Workspace</small></div>
        </div>
      </div>
    </header>

    <main class="dashboard-content">
      <section class="overview-grid">
        <article class="overview-card">
          <div class="overview-top"><span>Available AI Agents</span><span class="overview-icon">✳</span></div>
          <strong class="overview-value">04</strong>
          <small>Independent agents</small>
          <div class="mini-bars"><i></i><i></i><i></i><i></i></div>
        </article>

        <article class="overview-card">
          <div class="overview-top"><span>Platform Status</span><span class="overview-icon">⌁</span></div>
          <strong class="overview-value status-value">Prototype</strong>
          <small>Core backend agents implemented</small>
          <div class="status-line"><i></i> Development environment</div>
        </article>

        <article class="overview-card">
          <div class="overview-top"><span>Crop Detection</span><span class="overview-icon">♧</span></div>
          <strong class="overview-value">12</strong>
          <small>Experimental model classes</small>
          <div class="overview-foot">ML-powered image prediction</div>
        </article>
      </section>

      <section class="feature-grid">
        <article class="field-panel">
          <div class="field-art">
            <div class="field-overlay">
              <span class="field-tag">AGRIGUIDE · CROP INTELLIGENCE</span>
              <div class="field-title">A smarter way<br>to explore farming.</div>
              <p>Independent tools. One connected workspace.</p>
              <a href="#agents" class="field-button">Explore your agents <span>↗</span></a>
            </div>
            <div class="field-stamp">🌾</div>
          </div>
          <div class="field-caption">
            <span><i></i> Agriculture support workspace</span>
            <span>01 / OVERVIEW</span>
          </div>
        </article>

        <article class="quick-panel" id="crop-detection">
          <div class="panel-heading">
            <div><span class="section-label">IMAGE ANALYSIS</span><h2>Crop Detection</h2></div>
            <span class="panel-icon">⌕</span>
          </div>
          <div class="upload-illustration">🌿</div>
          <p>Explore experimental crop image prediction using the AgriGuide ML model.</p>
          <a href="#agent-workspace" class="panel-button" data-agent="crop-detection">Open Crop Detection <span>→</span></a>
          <small class="disclaimer">Experimental output · Not a definitive diagnosis</small>
        </article>
      </section>

      <section class="agents-section" id="agents">
        <div class="section-heading">
          <div>
            <span class="section-label">YOUR DIGITAL FARMING TEAM</span>
            <h2>AI tools at your fingertips</h2>
            <p>Choose an independent agent to explore its capabilities.</p>
          </div>
          <span class="section-counter">04 AGENTS</span>
        </div>

        <div class="agent-grid">
          <article class="agent-card">
            <div class="agent-card-top"><span class="agent-icon green">🌾</span><span>01</span></div>
            <span class="agent-type">GOVERNMENT SCHEME</span>
            <h3>PM-KISAN Eligibility</h3>
            <p>Explore a preliminary eligibility screening based on the information you provide.</p>
            <a href="#agent-workspace" class="agent-action" data-agent="pm-kisan">Open agent <span>↗</span></a>
          </article>

          <article class="agent-card">
            <div class="agent-card-top"><span class="agent-icon yellow">🌱</span><span>02</span></div>
            <span class="agent-type">FARMING SUPPORT</span>
            <h3>Farming Advisory</h3>
            <p>Get general farming guidance based on crop details and reported conditions.</p>
            <a href="#agent-workspace" class="agent-action" data-agent="farming-advisory">Open agent <span>↗</span></a>
          </article>

          <article class="agent-card">
            <div class="agent-card-top"><span class="agent-icon orange">📊</span><span>03</span></div>
            <span class="agent-type">MARKET INFORMATION</span>
            <h3>Market Price</h3>
            <p>Explore sample crop price information for agricultural market awareness.</p>
            <a href="#agent-workspace" class="agent-action" data-agent="market-price">Open agent <span>↗</span></a>
          </article>

          <article class="agent-card">
            <div class="agent-card-top"><span class="agent-icon blue">🔬</span><span>04</span></div>
            <span class="agent-type">MACHINE LEARNING</span>
            <h3>Crop Detection</h3>
            <p>Submit a crop image for an experimental ML-based prediction.</p>
            <a href="#agent-workspace" class="agent-action" data-agent="crop-detection">Open agent <span>↗</span></a>
          </article>
        </div>
      </section>

      <section id="agent-workspace" class="agent-workspace" hidden>
</section>

      <section class="about-panel" id="about">
        <div class="about-symbol">✳</div>
        <div>
          <span class="section-label">ABOUT THE PROJECT</span>
          <h2>Four independent agents. One AgriGuide.</h2>
          <p>AgriGuide is an agriculture-focused prototype demonstrating separate digital tools for scheme screening, farming guidance, market information and experimental crop detection.</p>
        </div>
      </section>

      <footer>
        <a href="#" class="footer-brand">✳ AgriGuide</a>
        <span>Built to explore smarter agriculture.</span>
        <span>Prototype · 2026</span>
      </footer>
    </main>
  </div>
`
const agentWorkspace = document.querySelector('#agent-workspace');

const agentDetails = {
  'pm-kisan': {
    title: 'PM-KISAN Eligibility',
    description: 'Preliminary screening based on the information you provide.',
    number: '01'
  },
  'farming-advisory': {
    title: 'Farming Advisory',
    description: 'Get general farming guidance based on crop conditions.',
    number: '02'
  },
  'market-price': {
    title: 'Market Price',
    description: 'Explore sample agricultural crop price information.',
    number: '03'
  },
  'crop-detection': {
    title: 'Crop Detection',
    description: 'Upload a crop image for experimental ML-based prediction.',
    number: '04'
  }
};

document.addEventListener('click', (event) => {
  const link = event.target.closest('[data-agent]');

  if (!link) return;

  event.preventDefault();

  const agent = agentDetails[link.dataset.agent];

  if (!agent) return;

  agentWorkspace.hidden = false;

  agentWorkspace.innerHTML = `
    <div class="workspace-heading">
      <span class="section-label">AGENT ${agent.number}</span>
      <h2>${agent.title}</h2>
      <p>${agent.description}</p>
      <button id="back-to-dashboard">← Back to Dashboard</button>
    </div>

    ${link.dataset.agent === 'pm-kisan' ? `
  <form id="pm-kisan-form" class="agent-form">

    <p class="form-intro">
      Answer all questions to get a preliminary screening result.
    </p>

    <div class="form-question">
      <label>1. Do you have cultivable land?</label>
      <div class="radio-options">
        <label><input type="radio" name="hasCultivableLand" value="true" required> Yes</label>
        <label><input type="radio" name="hasCultivableLand" value="false"> No</label>
      </div>
    </div>

    <div class="form-question">
      <label>2. Are you an institutional landholder?</label>
      <div class="radio-options">
        <label><input type="radio" name="institutionalLandholder" value="true" required> Yes</label>
        <label><input type="radio" name="institutionalLandholder" value="false"> No</label>
      </div>
    </div>

    <div class="form-question">
      <label>3. Do you or a family member hold a listed public office?</label>
      <div class="radio-options">
        <label><input type="radio" name="excludedPublicOffice" value="true" required> Yes</label>
        <label><input type="radio" name="excludedPublicOffice" value="false"> No</label>
      </div>
    </div>

    <div class="form-question">
      <label>4. Are you an excluded government employee?</label>
      <div class="radio-options">
        <label><input type="radio" name="excludedGovernmentEmployee" value="true" required> Yes</label>
        <label><input type="radio" name="excludedGovernmentEmployee" value="false"> No</label>
      </div>
    </div>

    <div class="form-question">
      <label>5. Do you receive a monthly pension of ₹10,000 or more?</label>
      <div class="radio-options">
        <label><input type="radio" name="pensionAtLeast10000" value="true" required> Yes</label>
        <label><input type="radio" name="pensionAtLeast10000" value="false"> No</label>
      </div>
    </div>

    <div class="form-question">
      <label>6. Have you paid income tax?</label>
      <div class="radio-options">
        <label><input type="radio" name="paidIncomeTax" value="true" required> Yes</label>
        <label><input type="radio" name="paidIncomeTax" value="false"> No</label>
      </div>
    </div>

    <div class="form-question">
      <label>7. Are you a registered professional in an excluded category?</label>
      <div class="radio-options">
        <label><input type="radio" name="practicingProfessional" value="true" required> Yes</label>
        <label><input type="radio" name="practicingProfessional" value="false"> No</label>
      </div>
    </div>

    <button type="submit" class="agent-action form-submit">
      Check Preliminary Eligibility →
    </button>

    <div id="pm-kisan-result" aria-live="polite"></div>
  </form>
` : link.dataset.agent === 'farming-advisory' ? `
  <form id="farming-advisory-form" class="agent-form">

    <p class="form-intro">
      Share basic crop conditions to receive general farming guidance.
    </p>

    <div class="form-question">
      <label for="advisory-crop">Select your crop</label>
      <select id="advisory-crop" name="crop" required>
        <option value="">Choose a crop</option>
        <option value="Rice">Rice</option>
        <option value="Wheat">Wheat</option>
        <option value="Maize">Maize</option>
        <option value="Other">Other</option>
      </select>
    </div>

    <div class="form-question">
      <label for="advisory-problem">What issue are you observing?</label>
      <select id="advisory-problem" name="problem" required>
        <option value="">Choose an issue</option>
        <option value="Yellowing leaves">Yellowing leaves</option>
        <option value="Pest activity">Pest activity</option>
        <option value="Slow growth">Slow growth</option>
        <option value="Irrigation concern">Irrigation concern</option>
        <option value="Other">Other</option>
      </select>
    </div>

    <div class="form-question">
      <label for="advisory-soil">Current soil condition</label>
      <select id="advisory-soil" name="soilCondition" required>
        <option value="">Choose soil condition</option>
        <option value="Dry">Dry</option>
        <option value="Normal">Normal</option>
        <option value="Waterlogged">Waterlogged</option>
        <option value="Unknown">Not sure</option>
      </select>
    </div>

    <button type="submit" class="agent-action form-submit">
      Get Farming Advice →
    </button>

    <div id="farming-advisory-result" aria-live="polite"></div>
  </form>
` : link.dataset.agent === 'farming-advisory' ? `
  <form id="farming-advisory-form" class="agent-form">

    <p class="form-intro">
      Share basic crop conditions to receive general farming guidance.
    </p>

    <div class="form-question">
      <label for="advisory-crop">Select your crop</label>
      <select id="advisory-crop" name="crop" required>
        <option value="">Choose a crop</option>
        <option value="Rice">Rice</option>
        <option value="Wheat">Wheat</option>
        <option value="Maize">Maize</option>
        <option value="Other">Other</option>
      </select>
    </div>

    <div class="form-question">
      <label for="advisory-problem">What issue are you observing?</label>
      <select id="advisory-problem" name="problem" required>
        <option value="">Choose an issue</option>
        <option value="Yellowing leaves">Yellowing leaves</option>
        <option value="Pest activity">Pest activity</option>
        <option value="Slow growth">Slow growth</option>
        <option value="Irrigation concern">Irrigation concern</option>
        <option value="Other">Other</option>
      </select>
    </div>

    <div class="form-question">
      <label for="advisory-soil">Current soil condition</label>
      <select id="advisory-soil" name="soilCondition" required>
        <option value="">Choose soil condition</option>
        <option value="Dry">Dry</option>
        <option value="Normal">Normal</option>
        <option value="Waterlogged">Waterlogged</option>
        <option value="Unknown">Not sure</option>
      </select>
    </div>

    <button type="submit" class="agent-action form-submit">
      Get Farming Advice →
    </button>

    <div id="farming-advisory-result" aria-live="polite"></div>
  </form>
` : link.dataset.agent === 'market-price' ? `
  <form id="market-price-form" class="agent-form">

    <p class="form-intro">
      Explore sample agricultural market prices by crop and market.
    </p>

    <div class="form-question">
      <label for="market-crop">Select crop</label>
      <select id="market-crop" name="crop" required>
        <option value="">Choose a crop</option>
        <option value="Rice">Rice</option>
        <option value="Wheat">Wheat</option>
        <option value="Maize">Maize</option>
      </select>
    </div>

    <div class="form-question">
      <label for="market-name">Enter market name</label>
      <input
        type="text"
        id="market-name"
        name="market"
        placeholder="e.g. Bhubaneswar"
        required
      >
    </div>

    <button type="submit" class="agent-action form-submit">
      Check Market Price →
    </button>

    <div id="market-price-result" aria-live="polite"></div>
  </form>
  ` : link.dataset.agent === 'crop-detection' ? `
  <form id="crop-detection-form" class="agent-form">

    <p class="form-intro">
      Upload a crop image to get an experimental ML-based prediction.
    </p>

    <div class="form-question">
      <label for="crop-image">Choose crop image</label>
      <input
        type="file"
        id="crop-image"
        name="image"
        accept="image/*"
        required
      >
      <small>Supported image formats: JPG, JPEG, PNG</small>
    </div>

    <button type="submit" class="agent-action form-submit">
      Analyze Crop Image →
    </button>

    <div id="crop-detection-result" aria-live="polite"></div>

  </form>
  ` : `
<div class="workspace-placeholder">
    <span>🌱</span>
    <h3>${agent.title} Workspace</h3>
    <p>Agent interface coming next.</p>
  </div>
`}
  `;

  agentWorkspace.scrollIntoView({ behavior: 'smooth' });

  document.querySelector('#back-to-dashboard').addEventListener('click', () => {
    agentWorkspace.hidden = true;
    document.querySelector('#agents').scrollIntoView({ behavior: 'smooth' });
  });
  const pmKisanForm = document.querySelector('#pm-kisan-form');

if (pmKisanForm) {
  pmKisanForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const submitButton = pmKisanForm.querySelector('.form-submit');
    const resultBox = document.querySelector('#pm-kisan-result');

    const formData = new FormData(pmKisanForm);
    const payload = Object.fromEntries(formData);

    Object.keys(payload).forEach((key) => {
      payload[key] = payload[key] === 'true';
    });

    submitButton.disabled = true;
    submitButton.textContent = 'Checking...';

    resultBox.textContent = 'Connecting to AgriGuide...';

    try {
      const response = await fetch('/api/pm-kisan/check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      resultBox.innerHTML = `
        <h3>${data.preliminaryResult || data.message || 'Screening Result'}</h3>
        <p>${data.message || ''}</p>
        ${
          data.reasons
            ? `<ul>${data.reasons.map(reason => `<li>${reason}</li>`).join('')}</ul>`
            : ''
        }
        <small>Preliminary prototype result. Not an official eligibility decision.</small>
      `;

    } catch (error) {
      resultBox.textContent =
        'Could not connect to the backend. Please check whether Spring Boot is running.';
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Check Preliminary Eligibility →';
    }
  });
}
const advisoryForm = document.querySelector('#farming-advisory-form');

if (advisoryForm) {
  advisoryForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const submitButton = advisoryForm.querySelector('.form-submit');
    const resultBox = document.querySelector('#farming-advisory-result');

    const payload = Object.fromEntries(new FormData(advisoryForm));

    submitButton.disabled = true;
    submitButton.textContent = 'Getting Advice...';
    resultBox.textContent = 'Connecting to AgriGuide...';

    try {
      const response = await fetch('/api/farming-advisory', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Request failed');
      }

      resultBox.innerHTML = `
        <h3>${data.status === 'success' ? 'Farming Guidance' : 'Result'}</h3>
        <p>${data.note || data.message || ''}</p>
        ${
          data.advice
            ? `<ul>${data.advice.map(item => `<li>${item}</li>`).join('')}</ul>`
            : ''
        }
        <small>General prototype guidance, not a crop-specific diagnosis.</small>
      `;

    } catch (error) {
      resultBox.textContent =
        'Could not connect to the farming advisory service. Check the backend.';
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Get Farming Advice →';
    }
  });
}
  const marketPriceForm = document.querySelector('#market-price-form');

if (marketPriceForm) {
  marketPriceForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const submitButton = marketPriceForm.querySelector('.form-submit');
    const resultBox = document.querySelector('#market-price-result');

    const payload = Object.fromEntries(new FormData(marketPriceForm));

    submitButton.disabled = true;
    submitButton.textContent = 'Checking Price...';
    resultBox.textContent = 'Connecting to AgriGuide...';

    try {
      const response = await fetch('/api/market-prices', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Request failed');
      }

      resultBox.innerHTML = `
        <h3>${data.status === 'success' ? 'Market Price Result' : 'Result'}</h3>
        ${
          data.status === 'success'
            ? `<p><strong>Crop:</strong> ${data.crop}</p>
               <p><strong>Market:</strong> ${data.market}</p>
               <p><strong>Price:</strong> ₹${data.pricePerQuintal} / quintal</p>`
            : `<p>${data.message || 'Price unavailable.'}</p>`
        }
        <small>${data.note || 'Sample market information.'}</small>
      `;

    } catch (error) {
      resultBox.textContent =
        'Could not connect to the market price service. Check the backend.';
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Check Market Price →';
    }
  });
}
const cropDetectionForm = document.querySelector('#crop-detection-form');

if (cropDetectionForm) {
  cropDetectionForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const submitButton = cropDetectionForm.querySelector('.form-submit');
    const resultBox = document.querySelector('#crop-detection-result');
    const fileInput = document.querySelector('#crop-image');

    const imageFile = fileInput.files[0];

    if (!imageFile) {
      resultBox.textContent = 'Please select an image first.';
      return;
    }

    const formData = new FormData();
    formData.append('image', imageFile);

    submitButton.disabled = true;
    submitButton.textContent = 'Analyzing Image...';
    resultBox.textContent = 'Processing crop image...';

    try {
      const response = await fetch('/api/crop-detection', {
        method: 'POST',
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Image analysis failed');
      }

      resultBox.innerHTML = `
        <h3>Crop Detection Result</h3>
        <p><strong>Predicted Class:</strong> ${data.predicted_class || 'Unavailable'}</p>
        <p><strong>Confidence Score:</strong> ${data.confidence ?? 'Unavailable'}%</p>
        <p>${data.note || 'Experimental ML prediction.'}</p>
        <small>Experimental result only. Not a definitive agricultural diagnosis.</small>
      `;

    } catch (error) {
      resultBox.textContent =
        'Could not analyze the image. Please check the crop detection services.';
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = 'Analyze Crop Image →';
    }
  });
}
});