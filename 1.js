function func(a = 0) {
  const init = typeof a === "number" && Number.isFinite(a) ? a : 0;
  function inner(b = 0) {
    const val = typeof b === "number" && Number.isFinite(b) ? b : 0;
    return func(init + val);
  }
  inner.valueOf = () => init;
  inner.toString = () => String(init);
  return inner;
}

console.log(+func(2)(3)(5));
console.log(+func(2)(3)(5)(10));
console.log(func(2)(3)(5) + 20);
console.log(`${func(2)(3)(5)}`);
console.log(func(2)(3)(5) == 10);
console.log(+func(2)()(5));
console.log(+func(2)(null)(5));
console.log(+func(2)(undefined)(5));
console.log(+func(2)("abc")(5));
console.log(+func(2)(NaN)(5));
console.log(+func(2)(Infinity)(5));
