// Clickable first pages for projects that have  demo: "..."  in content.js
// These are previews with sample text. They run no AI model.
const DEMOS = {
  // Light clinical dashboard: tabs on top, result meter below
  lung(box) {
    // Figures are the ones in the project's README
    const data = {
      "CT scan": [75, "ResNet50 features, then FLANN, 4 classes"],
      "ECG image": [77, "ResNet50 features, then FLANN, 3 heart condition classes"],
      "Patient survey": [98, "CSV table, then FLANN, lung cancer yes or no"]
    };
    box.innerHTML = `<h4>Lung Cancer Detection</h4>
      <div class="lc-tabs">${Object.keys(data).map(s => `<button type="button" aria-pressed="false">${s}</button>`).join("")}</div>
      <p class="lc-how" aria-live="polite"></p>
      <div class="lc-score"><strong></strong> test accuracy</div>
      <div class="lc-meter"><i></i></div>
      <small>Project results only. Not a diagnostic tool.</small>`;
    const tabs = box.querySelectorAll("button");
    const pick = b => {
      tabs.forEach(x => x.setAttribute("aria-pressed", x === b));
      const [score, how] = data[b.textContent];
      box.querySelector(".lc-how").textContent = how;
      box.querySelector("strong").textContent = `About ${score}%`;
      box.querySelector("i").style.width = score + "%";
    };
    tabs.forEach(b => b.onclick = () => pick(b));
    pick(tabs[0]);
  }
};
