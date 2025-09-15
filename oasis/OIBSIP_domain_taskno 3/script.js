const form = document.getElementById('converterForm');
const tempInput = document.getElementById('tempInput');
const inputUnit = document.getElementById('inputUnit');
const result = document.getElementById('result');

function round(num) {
  return Math.round(num * 100) / 100;
}

function convertTemperature(value, unit) {
  let c, f, k;
  switch (unit) {
    case 'c':
      c = value;
      f = (value * 9/5) + 32;
      k = value + 273.15;
      break;
    case 'f':
      c = (value - 32) * 5/9;
      f = value;
      k = c + 273.15;
      break;
    case 'k':
      c = value - 273.15;
      f = (c * 9/5) + 32;
      k = value;
      break;
    default:
      return null;
  }
  return { c: round(c), f: round(f), k: round(k) };
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const valStr = tempInput.value.trim();
  const unit = inputUnit.value;

  if (valStr === '' || isNaN(valStr)) {
    result.textContent = 'Please enter a valid number.';
    return;
  }

  const valNum = parseFloat(valStr);
  const conv = convertTemperature(valNum, unit);

  if (!conv) {
    result.textContent = 'Conversion error.';
    return;
  }

  let output = '';
  if (unit === 'c') {
    output = `${conv.f} °F | ${conv.k} K`;
  } else if (unit === 'f') {
    output = `${conv.c} °C | ${conv.k} K`;
  } else {
    output = `${conv.c} °C | ${conv.f} °F`;
  }

  result.textContent = `Converted Temperature: ${output}`;
});
