document.addEventListener("DOMContentLoaded", () => {
  const storedData =
    JSON.parse(localStorage.getItem("ecoData") || localStorage.getItem("ecoResults") || "null");

  if (!storedData) {
    document.getElementById("totalFootprint").innerText = "No data found";
    return;
  }

  const t = Number(storedData.travel) || 0;
  const e = Number(storedData.energy) || 0;
  const d = Number(storedData.diet) || 0;
  const p = Number(storedData.purchases) || 0;
  const total = t + e + d + p;

  const totalTons = total / 1000;

  const data = {
    travel: (t / total) * 100 || 0,
    energy: (e / total) * 100 || 0,
    diet: (d / total) * 100 || 0,
    purchases: (p / total) * 100 || 0,
  };

  const totalEl = document.getElementById("totalFootprint");
  const bars = [
    { el: document.getElementById("travelBar"), valEl: document.getElementById("travelValue"), value: data.travel, emission: t },
    { el: document.getElementById("energyBar"), valEl: document.getElementById("energyValue"), value: data.energy, emission: e },
    { el: document.getElementById("dietBar"), valEl: document.getElementById("dietValue"), value: data.diet, emission: d },
    { el: document.getElementById("purchasesBar"), valEl: document.getElementById("purchasesValue"), value: data.purchases, emission: p },
  ];

  function animate(duration = 2500) {
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);

      const currentTotal = totalTons * progress;
      totalEl.textContent = currentTotal.toFixed(2);

      bars.forEach(({ el, valEl, value, emission }) => {
        const current = value * progress;
        const currentEmission = emission * progress;

        el.style.width = current + "%";
        el.textContent = Math.round(current) + "%";
        valEl.textContent = currentEmission.toFixed(0);
      });

      if (progress < 1) requestAnimationFrame(step);
      else {
        totalEl.textContent = totalTons.toFixed(2);
        bars.forEach(({ el, valEl, value, emission }) => {
          el.style.width = value + "%";
          el.textContent = Math.round(value) + "%";
          valEl.textContent = emission.toFixed(0);
        });
      }
    }

    requestAnimationFrame(step);
  }

  animate();
});




