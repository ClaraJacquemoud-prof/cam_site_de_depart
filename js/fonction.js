let imgPrecedente;
let augmentation = 0;

function getPixel(x, y, img) {
  let i = 4 * (floor(y) * img.width + floor(x));
  return [
    img.pixels[i],
    img.pixels[i + 1],
    img.pixels[i + 2],
    img.pixels[i + 3],
  ];
}

function mouvementDetect(_cam, _previousFrame, threshold, vitesse) {
  precisionAnalyse = 10;
  _cam.loadPixels(); //ajouter
  _previousFrame.loadPixels(); //ajouter
  let diffGlobale = 0;
  for (let y = 0; y < _cam.height; y += precisionAnalyse) {
    for (let x = 0; x < _cam.width; x += precisionAnalyse) {
      let pixel = getPixel(x, y, _cam);
      let r1 = pixel[0];
      let g1 = pixel[1];
      let b1 = pixel[2];

      let pixel2 = getPixel(x, y, _previousFrame);
      let r2 = pixel2[0];
      let g2 = pixel2[1];
      let b2 = pixel2[2];

      let diff = dist(r1, g1, b1, r2, g2, b2);

      if (diff > threshold) {
        diffGlobale += diff;
      }
    }
  }

  let aug = map(
    diffGlobale,
    0,
    (_cam.width * _cam.height) / precisionAnalyse,
    -vitesse,
    vitesse,
  );

  aug = constrain(aug, -vitesse, vitesse);
  return aug;
}

function calculMouvement(_threshold, _vitesse) {
  let mouv = mouvementDetect(cam, imgPrecedente, _threshold, _vitesse);
  augmentation += mouv;
  augmentation = constrain(augmentation, 0, 1);

  return augmentation;
}
