const heatmapInstance = h337.create({
  container: document.getElementById("wrapper"),
  radius: 45,
  maxOpacity: 0.6,
  blur: 0.9
});

function addHeatmapPoint(x, y) {
  heatmapInstance.addData({
    x: x,
    y: y,
    value: 1
  });
}
