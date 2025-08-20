function hisobla(type) {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);
  let natija = 0;

  if (isNaN(num1) || isNaN(num2)) {
    document.getElementById("result").innerHTML = "Iltimos son kiriting!";
    return;
  }

  switch(type) {
    case 'add':
      natija = num1 + num2;
      break;
    case 'sub':
      natija = num1 - num2;
      break;
    case 'mul':
      natija = num1 * num2;
      break;
    case 'div':
      natija = num2 !== 0 ? (num1 / num2) : "0 ga bo‘lish mumkin emas!";
      break;
  }

  document.getElementById("result").innerHTML = "Result: " + natija;
}
