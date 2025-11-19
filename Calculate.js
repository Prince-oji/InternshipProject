const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    contents.forEach(c => c.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById(tab.dataset.tab).classList.add("active");
  });
});
document.getElementById("resetBtn").addEventListener("click", () => {
  document.querySelectorAll("input, select").forEach(el => (el.value = ""));
});
document.getElementById("calculateBtn").addEventListener("click", () => {

  const flights = parseFloat(document.getElementById("flights").value) || 0;
  const carKm = parseFloat(document.getElementById("carKm").value) || 0;
  const transport = parseFloat(document.getElementById("transport").value) || 0;
  const carType = document.getElementById("carType").value;

  let carFactor = 0;
  switch (carType) {
    case "petrol": carFactor = 0.21; break;
    case "diesel": carFactor = 0.24; break;
    case "hybrid": carFactor = 0.12; break;
    case "electric": carFactor = 0.05; break;
  }

  const travelEmission =
    flights * 0.25 + 
    carKm * 52 * carFactor + 
    transport * 52 * 0.07; 

  const electricity = parseFloat(document.getElementById("electricity").value) || 0;
  const fuelType = document.getElementById("fuelType").value;
  const ac = parseInt(document.getElementById("ac").value) || 0;
  const energyPractice = document.getElementById("energyPractice").value;

  let fuelFactor = 0;
  if (fuelType === "gas") fuelFactor = 2.9;
  else if (fuelType === "electric") fuelFactor = 1.5;
  else if (fuelType === "biogas") fuelFactor = 0.8;
  else if (fuelType === "wood") fuelFactor = 5;

  let efficiencyFactor = 1;
  if (energyPractice === "some") efficiencyFactor = 0.9;
  else if (energyPractice === "efficient") efficiencyFactor = 0.75;
  else if (energyPractice === "solar") efficiencyFactor = 0.6;

  const energyEmission =
    (electricity * 12 * 0.85 + fuelFactor * 12 + ac * 150) * efficiencyFactor;

  const dietType = document.getElementById("dietType").value;
  const waste = parseFloat(document.getElementById("waste").value) || 0;
  const foodSource = document.getElementById("foodSource").value;
  const proteinSource = document.getElementById("proteinSource").value;

  let dietFactor = 0;
  if (dietType === "meat") dietFactor = 3.5;
  else if (dietType === "mixed") dietFactor = 2.5;
  else if (dietType === "veg") dietFactor = 1.8;
  else if (dietType === "vegan") dietFactor = 1.2;

  let foodFactor = 1;
  if (foodSource === "local") foodFactor = 0.8;
  else if (foodSource === "imported") foodFactor = 1.2;

  let proteinFactor = 1;
  if (proteinSource === "meat") proteinFactor = 1.3;
  else if (proteinSource === "fish") proteinFactor = 1.1;
  else if (proteinSource === "eggs") proteinFactor = 1.0;
  else if (proteinSource === "plant") proteinFactor = 0.8;

  const dietEmission = dietFactor * foodFactor * proteinFactor * 300 + waste * 10;

  const clothes = parseFloat(document.getElementById("clothes").value) || 0;
  const electronics = parseFloat(document.getElementById("electronics").value) || 0;
  const shopping = document.getElementById("shopping").value;
  const recycle = document.getElementById("recycle").value;

  let shopFactor = 1;
  if (shopping === "rare") shopFactor = 0.6;
  else if (shopping === "monthly") shopFactor = 0.8;
  else if (shopping === "weekly") shopFactor = 1.1;
  else if (shopping === "daily") shopFactor = 1.4;

  let recycleFactor = 1;
  if (recycle === "sometimes") recycleFactor = 0.9;
  else if (recycle === "often") recycleFactor = 0.75;
  else if (recycle === "always") recycleFactor = 0.6;

  const purchaseEmission =
    (clothes * 20 + electronics * 200) * shopFactor * recycleFactor;

  const totalEmission = travelEmission + energyEmission + dietEmission + purchaseEmission;
  const travelPercent = (travelEmission / totalEmission) * 100;
  const energyPercent = (energyEmission / totalEmission) * 100;
  const dietPercent = (dietEmission / totalEmission) * 100;
  const purchasePercent = (purchaseEmission / totalEmission) * 100;

  const data = {
    travel: travelPercent,
    energy: energyPercent,
    diet: dietPercent,
    purchases: purchasePercent,
    total: totalEmission / 1000
  };
  
  localStorage.setItem("ecoData", JSON.stringify(data));
  window.location.href = "Result.html";
});

const calcBtn = document.getElementById("calculateBtn");
const inputs = document.querySelectorAll("input, select");

function checkAllFieldsFilled() {
  let allFilled = true;
  inputs.forEach(input => {
    if (
      (input.tagName === "INPUT" && input.value.trim() === "") ||
      (input.tagName === "SELECT" && input.value === "")
    ) {
      allFilled = false;
    }
  });

  calcBtn.disabled = !allFilled;
  calcBtn.style.opacity = allFilled ? "1" : "0.6";
  calcBtn.style.cursor = allFilled ? "pointer" : "not-allowed";
}

inputs.forEach(input => input.addEventListener("input", checkAllFieldsFilled));
checkAllFieldsFilled();

calcBtn.addEventListener("click", (e) => {
  let allFilled = true;
  inputs.forEach(input => {
    if (
      (input.tagName === "INPUT" && input.value.trim() === "") ||
      (input.tagName === "SELECT" && input.value === "")
    ) {
      allFilled = false;
    }
  });

  if (!allFilled) {
    e.preventDefault(); 
    alert("⚠️ Please fill in all the fields before calculating.");
  }
});


