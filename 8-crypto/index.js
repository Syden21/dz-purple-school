//password -> ssapdorw

function crypto(password) {
  const chars = password.split("");
  const head = chars.splice(0, chars.length / 2).reverse();
  if (chars.length < 2) {
    return head.concat(chars).join("");
  }

  return head
    .concat(chars.slice(-1))
    .concat(chars.slice(1, -1))
    .concat(chars.slice(0, 1))
    .join("");
}

function check(encrypted, original) {
  return crypto(encrypted) === original;
}

console.log(crypto("password"));
console.log(check("ssapdorw", "password"));
console.log(check("ssapdorw", "wrong"));

console.log(crypto("password123"));
console.log(check(crypto("password123"), "password123"));
console.log(check(crypto("password123"), "password12"));

console.log(crypto("abcdefg"));
console.log(check(crypto("abcdefg"), "abcdefg"));
console.log(check(crypto("abcdefg"), "abcde"));
