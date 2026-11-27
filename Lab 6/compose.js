const compose = (...fns) => {
  const handlers = { error: [] };

  const fn = (x) => {
    let acc = x;
    for (let i = fns.length - 1; i >= 0; i--) {
      try {
        acc = fns[i](acc);
      } catch (err) {
        for (const handler of handlers.error) {
          handler(err);
        }
        return undefined;
      }
    }
    return acc;
  };

  fn.on = (event, handler) => {
    if (event === 'error' && typeof handler === 'function') {
      handlers.error.push(handler);
    }
  };

  return fn;
};

const inc = (x) => ++x;
const twice = (x) => x * 2;
const fail = () => {
  throw new Error('Something went wrong');
};

const f = compose(inc, fail, twice);
f.on('error', (err) => {
  console.log('Caught error:', err.message);
});

const result = f(5);
console.log(result); // undefined