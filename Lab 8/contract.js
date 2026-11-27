const contract = (fn, ...types) => {
  const argTypes = types.slice(0, -1);
  const resultType = types[types.length - 1];

  const checkType = (value, TypeConstructor) => {
    const expectedType = TypeConstructor.name.toLowerCase();
    if (typeof value !== expectedType) {
      throw new TypeError(`Expected ${expectedType}, got ${typeof value}`);
    }
  };

  return (...args) => {
    if (args.length !== argTypes.length) {
      throw new TypeError(`Expected ${argTypes.length} arguments, got ${args.length}`);
    }

    for (let i = 0; i < argTypes.length; i++) {
      checkType(args[i], argTypes[i]);
    }

    const res = fn(...args);
    checkType(res, resultType);
    return res;
  };
};

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
const res1 = addNumbers(2, 3);
console.dir(res1); // 5

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
const res2 = concatStrings('Hello ', 'world!');
console.dir(res2); // Hello world!