function func(a) {
  function inner(b) {
    return func(a + b);
  }
  inner.valueOf = () => a;
  inner.toString = () => String(a);
  return inner;
}

console.log(+func(2)(3)(5));
console.log(+func(2)(3)(5)(10));
console.log(func(2)(3)(5) + 20);
console.log(`${func(2)(3)(5)}`);
console.log(func(2)(3)(5) == 10);
