export function capitalize(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export function reverseString(string) {
  return string.split("").reverse().join("");
}

export const calculator = {
  add(a, b) {
    return a + b;
  },
  subtract(a, b) {
    return a - b;
  },
  multiply(a, b) {
    return a * b;
  },
  divide(a, b) {
    return a / b;
  },
};

export function caesarCipher(string, shift) {
  const ALPHABET = "abcdefghijklmnopqrstuvwxyz";

  return string
    .split("")
    .map((char) => {
      const index = ALPHABET.indexOf(char.toLowerCase());

      if (index === -1) return char;

      const cipheredIndex = (((index + shift) % 26) + 26) % 26;

      const cipheredChar = ALPHABET[cipheredIndex];

      if (char === char.toUpperCase()) return cipheredChar.toUpperCase();

      return cipheredChar;
    })
    .join("");
}

export function analyzeArray(array) {
  let average = 0;
  let min = Infinity;
  let max = -Infinity;
  let length = 0;

  for (let number of array) {
    average += number;

    if (number < min) min = number;

    if (number > max) max = number;

    length++;
  }

  average /= length;

  return {
    average,
    min,
    max,
    length,
  };
}
