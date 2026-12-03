//password -> ssapdorw

function crypto(password) {
  const chars = password.split("");
  return chars
    .slice(0, 4)
    .reverse()
    .concat(chars.slice(7, 8))
    .concat(chars.slice(5, 7))
    .concat(chars.slice(4, 5))
    .join("");
}

function check(encrypted, original) {
  const chars = encrypted.split("");
  return (
    chars
      .slice(0, 4)
      .reverse()
      .concat(chars.slice(7, 8))
      .concat(chars.slice(5, 7))
      .concat(chars.slice(4, 5))
      .join("") === original
  );
}

crypto("password");
console.log(check("ssapdorw", "password"));
check("ssapdorw", "wrong");
