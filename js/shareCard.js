function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 6) {
  const chars = Array.from(text);
  let line = '';
  let currentY = y;
  let lineCount = 0;

  for (let i = 0; i < chars.length; i++) {
    const testLine = line + chars[i];
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && i > 0) {
      lineCount++;
      if (lineCount >= maxLines) {
        ctx.fillText(line.slice(0, -1) + '…', x, currentY);
        return currentY + lineHeight;
      }
      ctx.fillText(line, x, currentY);
      line = chars[i];
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line) {
    ctx.fillText(line, x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

window.ZodiacSim = window.ZodiacSim || {};
window.ZodiacSim.generateAndDownloadShareCard = async function generateAndDownloadShareCard({
  mySign,
  myGender,
  myIndex,
  partnerSign,
  partnerGender,
  partnerIndex,
  stage,
  scenario,
  report
}) {
  const canvas = document.getElementById('share-canvas');
  const ctx = canvas.getContext('2d');
  const W = 1080;
  const H = 1350;

  const { loadTransparentSheet } = window.ZodiacSim;
  const [maleUrl, femaleUrl, shaofuImg] = await Promise.all([
    loadTransparentSheet('./assets/zodiac-male-sheet.jpg'),
    loadTransparentSheet('./assets/zodiac-female-sheet.jpg'),
    loadImage('./assets/shaofu-pixel.jpg')
  ]);
  const [maleSheet, femaleSheet] = await Promise.all([loadImage(maleUrl), loadImage(femaleUrl)]);

  // Arcade Dark Background
  ctx.fillStyle = '#0d0c1d';
  ctx.fillRect(0, 0, W, H);

  // Pixel Border Frame
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 8;
  ctx.strokeRect(20, 20, W - 40, H - 40);
  ctx.strokeStyle = '#ef4444';
  ctx.lineWidth = 4;
  ctx.strokeRect(34, 34, W - 68, H - 68);

  // Top KO Banner
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(300, 56, 480, 52);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.strokeRect(300, 56, 480, 52);

  ctx.fillStyle = '#facc15';
  ctx.font = '900 26px "DotGothic16", "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🔥 《十二星座吵架模擬器》K.O.戰報', W / 2, 92);

  // Draw P1 & P2 Sprites
  const drawFighter = (sheet, idx, x, y, size, flip) => {
    if (!sheet) return;
    const sw = sheet.width / 4;
    const sh = sheet.height / 3;
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (flip) {
      ctx.translate(x + size, y);
      ctx.scale(-1, 1);
      ctx.drawImage(sheet, col * sw, row * sh, sw, sh, 0, 0, size, size);
    } else {
      ctx.drawImage(sheet, col * sw, row * sh, sw, sh, x, y, size, size);
    }
    ctx.restore();
  };

  const p1Sheet = myGender === 'male' ? maleSheet : femaleSheet;
  const p2Sheet = partnerGender === 'male' ? maleSheet : femaleSheet;
  drawFighter(p1Sheet, myIndex, 160, 128, 200, false);
  drawFighter(p2Sheet, partnerIndex, 720, 128, 200, true);

  // VS Text
  ctx.fillStyle = '#facc15';
  ctx.font = '900 56px "Press Start 2P", "Noto Sans TC", sans-serif';
  ctx.fillText('VS', W / 2, 248);

  // Fighter Names
  ctx.fillStyle = '#38bdf8';
  ctx.font = '900 32px "DotGothic16", "Noto Sans TC", sans-serif';
  ctx.fillText(`1P ${mySign.symbol} ${mySign.name}`, 260, 356);

  ctx.fillStyle = '#fb7185';
  ctx.fillText(`2P ${partnerSign.symbol} ${partnerSign.name}`, 820, 356);

  ctx.fillStyle = '#a5b4fc';
  ctx.font = '700 24px "DotGothic16", "Noto Sans TC", sans-serif';
  ctx.fillText(`${stage.yearsLabel} ｜ 導火線：${scenario.title}`, W / 2, 404);

  // Verdict
  ctx.fillStyle = '#facc15';
  ctx.font = '900 46px "DotGothic16", "Noto Sans TC", sans-serif';
  ctx.fillText(report.verdictTitle, W / 2, 466);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '500 24px "DotGothic16", "Noto Sans TC", sans-serif';
  ctx.fillText(report.verdictSub, W / 2, 506);

  // Stat Boxes
  const drawStatBox = (x, y, w, h, borderColor, label, val, valColor, tag) => {
    ctx.fillStyle = '#16152c';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 4;
    ctx.strokeRect(x, y, w, h);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#a5b4fc';
    ctx.font = '700 24px "DotGothic16", "Noto Sans TC", sans-serif';
    ctx.fillText(label, x + 28, y + 46);

    ctx.fillStyle = valColor;
    ctx.font = '900 76px "DotGothic16", "Noto Sans TC", sans-serif';
    ctx.fillText(`${val}%`, x + 28, y + 132);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '500 21px "DotGothic16", "Noto Sans TC", sans-serif';
    ctx.fillText(tag, x + 28, y + 174);
  };

  drawStatBox(72, 536, 452, 198, '#f43f5e', '💥 吵架破壞力', report.damageScore, '#fb7185', report.damageTag);
  drawStatBox(556, 536, 452, 198, '#38bdf8', '🧊 冷戰傾向', report.coldScore, '#38bdf8', report.coldTag);

  // Blind Spot
  ctx.fillStyle = '#16152c';
  ctx.fillRect(72, 760, 936, 190);
  ctx.strokeStyle = '#4b4780';
  ctx.lineWidth = 4;
  ctx.strokeRect(72, 760, 936, 190);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#22d3ee';
  ctx.font = '900 26px "DotGothic16", "Noto Sans TC", sans-serif';
  ctx.fillText('🔍 溝通盲點 / WEAKNESS', 100, 804);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '500 23px "DotGothic16", "Noto Sans TC", sans-serif';
  wrapText(ctx, report.blindSpot, 100, 846, 880, 34, 3);

  // Shaofu Sensei Box
  ctx.fillStyle = '#241428';
  ctx.fillRect(72, 976, 936, 260);
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 4;
  ctx.strokeRect(72, 976, 936, 260);

  if (shaofuImg) {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(shaofuImg, 96, 1000, 120, 120);
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 3;
    ctx.strokeRect(96, 1000, 120, 120);
    ctx.restore();
  }

  ctx.fillStyle = '#facc15';
  ctx.font = '900 28px "DotGothic16", "Noto Sans TC", sans-serif';
  ctx.fillText('🕶️ 少甫老師的毒舌評語', 238, 1036);

  ctx.fillStyle = '#fef3c7';
  ctx.font = '500 24px "DotGothic16", "Noto Sans TC", sans-serif';
  wrapText(ctx, report.shaofuQuote, 238, 1082, 740, 36, 4);

  // Footer
  ctx.textAlign = 'center';
  ctx.fillStyle = '#a5b4fc';
  ctx.font = '700 21px "DotGothic16", "Noto Sans TC", sans-serif';
  ctx.fillText('INSERT COIN TO CONTINUE 👉 #十二星座吵架模擬器', W / 2, 1284);

  const link = document.createElement('a');
  link.download = `十二星座吵架戰報_${mySign.name}vs${partnerSign.name}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
};
