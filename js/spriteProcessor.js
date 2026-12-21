window.ZodiacSim = window.ZodiacSim || {};

/**
 * Loads a 4x3 sprite sheet JPEG and removes the solid dark background (#0d0c1d)
 * using edge flood-fill per cell so internal dark outlines/hair remain intact.
 */
window.ZodiacSim.loadTransparentSheet = function loadTransparentSheet(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const w = img.width;
      const h = img.height;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);

      const imgData = ctx.getImageData(0, 0, w, h);
      const data = imgData.data;

      const cols = 4;
      const rows = 3;
      const cellW = Math.floor(w / cols);
      const cellH = Math.floor(h / rows);

      const isBgColor = (idx) => {
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        // Solid dark navy/black background around #0d0c1d
        return r < 40 && g < 38 && b < 58 && Math.abs(r - g) < 16;
      };

      const visited = new Uint8Array(w * h);

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x0 = col * cellW;
          const y0 = row * cellH;
          const x1 = col === cols - 1 ? w - 1 : (col + 1) * cellW - 1;
          const y1 = row === rows - 1 ? h - 1 : (row + 1) * cellH - 1;

          const queue = [];
          const pushIfBg = (x, y) => {
            const p = y * w + x;
            if (visited[p]) return;
            const idx = p * 4;
            if (isBgColor(idx)) {
              visited[p] = 1;
              queue.push(p);
            }
          };

          // Seed from all 4 borders of each cell
          for (let x = x0; x <= x1; x++) {
            pushIfBg(x, y0);
            pushIfBg(x, y1);
          }
          for (let y = y0; y <= y1; y++) {
            pushIfBg(x0, y);
            pushIfBg(x1, y);
          }

          let head = 0;
          while (head < queue.length) {
            const p = queue[head++];
            const idx = p * 4;
            data[idx + 3] = 0; // Transparent

            const px = p % w;
            const py = (p - px) / w;

            if (px > x0) pushIfBg(px - 1, py);
            if (px < x1) pushIfBg(px + 1, py);
            if (py > y0) pushIfBg(px, py - 1);
            if (py < y1) pushIfBg(px, py + 1);
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => resolve(src);
    img.src = src;
  });
};
