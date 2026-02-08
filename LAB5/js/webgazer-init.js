window.onload = async () => {

  await webgazer
    .setRegression('ridge')
    .setGazeListener((data) => {
      if (!data) return;

      console.log('👁️', data.x, data.y);

      if (window.heatmapInstance) {
        heatmapInstance.addData({
          x: Math.round(data.x),
          y: Math.round(data.y),
          value: 1
        });
      }
    })
    .begin();

  webgazer.showVideo(true);
  webgazer.showFaceOverlay(true);
  webgazer.showPredictionPoints(true);
};
