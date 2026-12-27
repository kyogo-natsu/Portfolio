function bayerMatrix(size) {
  let matrix = [0];
  for (let side = 1; side < size; side *= 2) {
    const nextSide = side * 2;
    const next = new Uint8Array(nextSide * nextSide);
    for (let y = 0; y < side; y += 1) {
      for (let x = 0; x < side; x += 1) {
        const rank = 4 * matrix[y * side + x];
        const index = y * nextSide + x;
        next[index] = rank;
        next[index + side] = rank + 2;
        next[index + side * nextSide] = rank + 3;
        next[index + side * nextSide + side] = rank + 1;
      }
    }
    matrix = next;
  }
  return matrix;
}

function bevelHeight(mask, width, height) {
  const distance = new Float32Array(mask.length);
  for (let i = 0; i < mask.length; i += 1) {
    const x = i % width;
    const y = Math.floor(i / width);
    distance[i] = mask[i] ? Math.min(x + 1, width - x, y + 1, height - y) : 0;
  }

  const diagonal = Math.SQRT2;
  for (const step of [1, -1]) {
    for (let i = step > 0 ? 0 : distance.length - 1; i >= 0 && i < distance.length; i += step) {
      if (!mask[i]) continue;
      const x = i % width;
      const previousRow = i - width * step;
      const previousX = x - step;
      const nextX = x + step;
      let nearest = distance[i];
      if (previousX >= 0 && previousX < width) nearest = Math.min(nearest, distance[i - step] + 1);
      if (previousRow >= 0 && previousRow < distance.length) {
        nearest = Math.min(nearest, distance[previousRow] + 1);
        if (previousX >= 0 && previousX < width) nearest = Math.min(nearest, distance[previousRow - step] + diagonal);
        if (nextX >= 0 && nextX < width) nearest = Math.min(nearest, distance[previousRow + step] + diagonal);
      }
      distance[i] = nearest;
    }
  }

  const radius = height * .13;
  return distance.map((value) => value <= 0 ? 0 : 1 - Math.exp(-(value - .35) / radius));
}

export function renderPixelWordmark(panel, matrixSize) {
  const canvas = panel.querySelector('canvas');
  const image = panel.querySelector('img');
  const context = canvas.getContext('2d', { willReadFrequently: true });
  const box = image.getBoundingClientRect();
  if (!context || !box.width || !image.naturalWidth) return;

  const scale = window.devicePixelRatio;
  const block = Math.max(2, Math.round(box.width * scale / 228));
  const width = Math.floor(box.width * scale / block);
  const height = Math.round(width * image.naturalHeight / image.naturalWidth);
  canvas.width = width;
  canvas.height = height;
  // The raster is enlarged by a whole number of physical pixels, with no interpolated colors.
  canvas.style.width = `${width * block / scale}px`;
  canvas.style.height = `${height * block / scale}px`;
  canvas.style.left = `${Math.round((box.left * scale + (box.width * scale - width * block) / 2)) / scale - box.left}px`;
  canvas.style.top = `${Math.round((box.top * scale + (box.height * scale - height * block) / 2)) / scale - box.top}px`;

  context.drawImage(image, 0, 0, width, height);
  const source = context.getImageData(0, 0, width, height).data;
  const mask = new Uint8Array(width * height);
  for (let i = 0; i < mask.length; i += 1) mask[i] = source[i * 4 + 3] >= 128;

  const colors = getComputedStyle(panel);
  const readColor = (variable) => {
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = colors.getPropertyValue(variable).trim();
    context.fillRect(0, 0, 1, 1);
    return context.getImageData(0, 0, 1, 1).data;
  };
  const yellow = readColor('--yellow');
  const pink = readColor('--neon-pink');
  const ranks = bayerMatrix(matrixSize);
  const surface = bevelHeight(mask, width, height);
  const pixels = context.createImageData(width, height);
  const slopeScale = height * .115;

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const i = y * width + x;
      let tone = 0;
      if (mask[i]) {
        const dx = ((x + 1 < width ? surface[i + 1] : 0) - (x ? surface[i - 1] : 0)) * slopeScale;
        const dy = ((surface[i + width] ?? 0) - (surface[i - width] ?? 0)) * slopeScale;
        const light = Math.max(0, (.56 * dx + .62 * dy + .55) / Math.hypot(dx, dy, 1));
        tone = .11 + .81 * light + .19 * surface[i] + .1 * (1 - y / height);
      }
      const threshold = (ranks[(y % matrixSize) * matrixSize + x % matrixSize] + .5) / ranks.length;
      pixels.data.set(tone > threshold ? yellow : pink, i * 4);
    }
  }

  context.putImageData(pixels, 0, 0);
  canvas.hidden = false;
  image.classList.add('is-mask-source');
}
