/* UX only: start/stop. All animation itself is CSS (.paused sets animation-play-state). */
(function () {
  var scene = document.getElementById("scene"), btn = document.getElementById("toggle");
  btn.addEventListener("click", function () {
    var paused = scene.classList.toggle("paused");
    btn.textContent = paused ? "Play" : "Pause";
    btn.setAttribute("aria-pressed", String(paused));
  });
  document.addEventListener("keydown", function (e) {
    if (e.code === "Space" && e.target === document.body) { e.preventDefault(); btn.click(); }
  });
})();
