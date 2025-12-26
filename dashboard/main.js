const state = {
  port: null,
  stats: {
    requests: 0,
    cached: 0,
    errors: 0,
  },
};

/* -------------------------------
     Worker initialization
  --------------------------------*/
function initWorker() {
  let worker;

  try {
    worker = new SharedWorker("./shared-worker.js");
    state.port = worker.port;
    console.log("SharedWorker connected");
    updateStatus(true);
  } catch (err) {
    console.warn("SharedWorker failed, falling back:", err);
    worker = new Worker("./shared-worker.js");
    state.port = worker;
    updateStatus(true);
  }

  state.port.onmessage = (e) => handleMessage(e.data);
  state.port.start?.();
}

initWorker();

/* -------------------------------
     UI wiring
  --------------------------------*/
document.querySelectorAll(".api-card").forEach((card) => {
  const apiName = card.dataset.api;
  const endpoint = card.querySelector(".api-info p").textContent;
  const btn = card.querySelector(".refresh-btn");

  btn.addEventListener("click", () => {
    btn.classList.add("spinning");

    state.port.postMessage({
      type: "fetch",
      apiName,
      endpoint,
      ttl: 30000,
    });
  });
});

document.getElementById("clear-cache").addEventListener("click", () => {
  state.port.postMessage({ type: "clearCache" });
  document.querySelectorAll(".api-body").forEach((b) => (b.innerHTML = ""));
});

/* -------------------------------
     Message handling
  --------------------------------*/
function handleMessage(msg) {
  const { type, apiName, data, error, cached } = msg;

  if (type === "loading") renderLoading(apiName);

  if (type === "response") {
    renderData(apiName, data, cached);
    increment("requests");
    if (cached) increment("cached");
  }

  if (type === "error") {
    renderError(apiName, error);
    increment("requests");
    increment("errors");
  }

  if (type === "cacheCleared") resetStats();
}

/* -------------------------------
     Rendering
  --------------------------------*/
function renderLoading(api) {
  getBody(
    api
  ).innerHTML = `<div class="loading"><div class="spinner"></div></div>`;
}

function renderData(api, data, cached) {
  const body = getBody(api);
  const btn = getBtn(api);
  btn.classList.remove("spinning");

  const preview = Array.isArray(data) ? data.slice(0, 2) : data;
  const count = Array.isArray(data) ? data.length : Object.keys(data).length;

  body.innerHTML = `
      ${cached ? `<div class="cached-badge">Cached</div>` : ""}
      <div class="api-content">
        <div class="api-value">${count}</div>
        <div class="data-preview">
          <pre>${JSON.stringify(preview, null, 2)}</pre>
        </div>
      </div>
    `;
}

function renderError(api, error) {
  const body = getBody(api);
  const btn = getBtn(api);
  btn.classList.remove("spinning");
  body.innerHTML = `<div class="error">${error}</div>`;
}

/* -------------------------------
     Helpers
  --------------------------------*/
function getBody(api) {
  return document.querySelector(`[data-api="${api}"] .api-body`);
}

function getBtn(api) {
  return document.querySelector(`[data-api="${api}"] .refresh-btn`);
}

function increment(key) {
  state.stats[key]++;
  document.getElementById(`stat-${key}`).textContent = state.stats[key];
}

function resetStats() {
  state.stats = { requests: 0, cached: 0, errors: 0 };
  ["requests", "cached", "errors"].forEach(
    (k) => (document.getElementById(`stat-${k}`).textContent = "0")
  );
}

function updateStatus(connected) {
  const status = document.getElementById("status");
  status.className = `status-badge ${connected ? "connected" : "disconnected"}`;
  status.innerHTML = `<span>●</span><span>${
    connected ? "Connected" : "Disconnected"
  }</span>`;
}
