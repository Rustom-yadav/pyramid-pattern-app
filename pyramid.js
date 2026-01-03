function pyramid(char, rows, inverted) {
  let result = "\n";

  if (inverted) {
    for (let i = rows - 1; i >= 0; i--) {
      let spaces = " ".repeat(rows - i - 1);
      let chars = char.repeat(2 * i + 1);
      result += spaces + chars + "\n";
    }
  } else {
    for (let i = 0; i < rows; i++) {
      let spaces = " ".repeat(rows - i - 1);
      let chars = char.repeat(2 * i + 1);
      result += spaces + chars + "\n";
    }
  }

  return result;
}

console.log(pyramid("*", 6, false));
console.log(pyramid("*", 3, true));
console.log(pyramid("*", 4, false));
console.log(pyramid("*", 5, true));
console.log(pyramid("*", 2, false));


