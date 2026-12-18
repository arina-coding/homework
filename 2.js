function stringToObject(str) {
  const parts = str.split(".");

  function build(index) {
    if (index === parts.length) {
      return {};
    }
    return {
      [parts[index]]: build(index + 1),
    };
  }
  return build(0);
}
console.log(stringToObject("one.two.three.four.five"));
