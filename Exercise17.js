// Password strength checker

function checkPasswordStrength(password) {
  if (password.length < 7) console.log("Weak");
  else if (password.length >= 7 && password.length <= 9) console.log("Moderate");
  console.log("Strong");
}

["amina", "samson", "Difficult8", "guruOfthemosthigh@999"].forEach(password => {
  console.log(`${password}:`);
  checkPasswordStrength(password);
})

