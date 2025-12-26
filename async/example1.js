// Example of using Promise.allSettled to handle multiple API calls
function fakeApi(name, delay, shouldFail = false) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail) reject(`${name} failed`);
      else resolve(`${name} data`);
    }, delay);
  });
}

async function loadDashboard() {
  try {
    const results = await Promise.allSettled([
      fakeApi("Weather", 2000),
      fakeApi("News", 3000),
      fakeApi("Stocks", 1500, true),
    ]);

    console.log(results);
  } catch (e) {
    console.error(e);
  }
}

loadDashboard();
