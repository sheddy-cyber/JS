// Example of using Promise.allSettled to handle multiple API calls with timeout
async function fetchWithTimeout(url, timeout = 5000) {
  const controller = new AbortController();

  setTimeout(() => controller.abort(), timeout);

  const res = await fetch(url, { signal: controller.signal });
  return res.json();
}

async function loadDashboard() {
  const apis = [
    fetchWithTimeout("https://api.example.com/weather"),
    fetchWithTimeout("https://api.example.com/news"),
  ];

  const results = await Promise.allSettled(apis);
  console.log(results);
}

loadDashboard();