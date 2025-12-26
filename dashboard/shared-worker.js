class APICache {
  constructor() {
    this.cache = new Map();
  }

  set(key, data, ttl) {
    this.cache.set(key, {
      data,
      expires: Date.now() + ttl,
    });
  }

  get(key) {
    const entry = this.cache.get(key);
    if (!entry || Date.now() > entry.expires) {
      this.cache.delete(key);
      return null;
    }
    return entry.data;
  }

  clear() {
    this.cache.clear();
  }
}

class RateLimiter {
  constructor(max, windowMs) {
    this.max = max;
    this.windowMs = windowMs;
    this.requests = new Map();
  }

  canRequest(key) {
    const now = Date.now();
    const history = (this.requests.get(key) || []).filter(
      (t) => now - t < this.windowMs
    );

    if (history.length >= this.max) return false;

    history.push(now);
    this.requests.set(key, history);
    return true;
  }
}

const cache = new APICache();
const limiter = new RateLimiter(10, 60000);
const ports = new Set();

/* -------------------------------
     SharedWorker support
  --------------------------------*/
self.onconnect = (e) => {
  const port = e.ports[0];
  ports.add(port);
  setupPort(port);
};

/* -------------------------------
     Regular Worker fallback
  --------------------------------*/
self.onmessage = (e) => {
  setupPort(self);
  self.onmessage(e);
};

function setupPort(port) {
  port.onmessage = async (e) => {
    const msg = e.data;

    if (msg.type === "fetch") {
      const { endpoint, apiName, ttl } = msg;

      const cached = cache.get(endpoint);
      if (cached) {
        port.postMessage({
          type: "response",
          apiName,
          data: cached,
          cached: true,
        });
        return;
      }

      if (!limiter.canRequest(endpoint)) {
        port.postMessage({
          type: "error",
          apiName,
          error: "Rate limited. Try again shortly.",
        });
        return;
      }

      port.postMessage({ type: "loading", apiName });

      try {
        const res = await fetch(endpoint);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        cache.set(endpoint, data, ttl);

        port.postMessage({
          type: "response",
          apiName,
          data,
          cached: false,
        });
      } catch (err) {
        port.postMessage({
          type: "error",
          apiName,
          error: err.message,
        });
      }
    }

    if (msg.type === "clearCache") {
      cache.clear();
      port.postMessage({ type: "cacheCleared" });
    }
  };

  port.start?.();
}
