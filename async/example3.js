// Example of creating a rate limiter for API calls
function createRateLimiter(limit) {
  let active = 0;
  const queue = [];

  return async function run(task) {
    if (active >= limit) {
      await new Promise((resolve) => queue.push(resolve));
    }

    active++;

    try {
      return await task();
    } finally {
      active--;
      if (queue.length) queue.shift()();
    }
  };
}

const limit = createRateLimiter(2);

const safeFetch = (url) => limit(() => fetch(url).then((r) => r.json()));
