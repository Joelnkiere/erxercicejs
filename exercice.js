function verifierAge(age) {
  if (age >= 18) {
    return "Majeur";
  } else {
    return "Mineur";
  }
}

console.log(verifierAge(20));
console.log(verifierAge(16));