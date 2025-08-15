document.getElementById("convertBtn").addEventListener("click", () => {
  const inputTemp = parseFloat(document.getElementById("temperatureInput").value);
  const fromUnit = document.getElementById("fromUnit").value;
  const toUnit = document.getElementById("toUnit").value;
  const resultDiv = document.getElementById("result");

  if (isNaN(inputTemp)) {
    resultDiv.textContent = "⚠️ Please enter a valid temperature.";
    return;
  }

  if (fromUnit === toUnit) {
    resultDiv.textContent = `✅ ${inputTemp.toFixed(2)}°${toUnit}`;
    return;
  }

  let tempInCelsius;

  // Step 1: Convert input to Celsius
  switch (fromUnit) {
    case 'C':
      tempInCelsius = inputTemp;
      break;
    case 'F':
      tempInCelsius = (inputTemp - 32) * 5 / 9;
      break;
    case 'K':
      tempInCelsius = inputTemp - 273.15;
      break;
  }

  let finalTemp;

  // Step 2: Convert Celsius to target unit
  switch (toUnit) {
    case 'C':
      finalTemp = tempInCelsius;
      break;
    case 'F':
      finalTemp = (tempInCelsius * 9 / 5) + 32;
      break;
    case 'K':
      finalTemp = tempInCelsius + 273.15;
      break;
  }

  resultDiv.textContent = `✅ Converted: ${finalTemp.toFixed(2)}°${toUnit}`;
});
