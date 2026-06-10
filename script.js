function predictWaste() {
  let qty = parseFloat(document.getElementById("foodQty").value);
  let event = document.getElementById("eventType").value;

  if (!qty || qty <= 0) {
    document.getElementById("result").innerHTML =
      "Please enter a valid food quantity.";
    return;
  }

  let waste = 0;

  if (event === "home") {
    waste = qty * 0.1;
  } else if (event === "hotel") {
    waste = qty * 0.3;
  } else {
    waste = qty * 0.5;
  }

  let suggestion = "";

  if (waste > 5) {
    suggestion =
      "High food waste predicted. Consider donating surplus food to nearby NGOs or shelters.";
  } else {
    suggestion =
      "Food waste is low. Your planning appears efficient.";
  }

  document.getElementById("result").innerHTML =
    `<b>Estimated Waste:</b> ${waste.toFixed(2)} kg <br><br>
     <b>Recommendation:</b> ${suggestion}`;
}