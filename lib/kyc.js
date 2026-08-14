// KYC Verifier engine — runs entirely in the browser via <canvas>, so the
// demo works with zero backend and no model downloads. It performs real
// (if simple) image analysis: resolution, brightness, and a colour-profile
// comparison between the ID photo and the selfie. It is NOT a face-matching
// model. Production roadmap: swap `compareImages` for the DeepFace +
// OCR pipeline described in kyc-verifier/ in the README.

export function readImageStats(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const size = 64; // downsample for a fast, stable colour profile
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, size, size);
      const { data } = ctx.getImageData(0, 0, size, size);

      let r = 0,
        g = 0,
        b = 0,
        brightness = 0;
      const pixels = data.length / 4;
      for (let i = 0; i < data.length; i += 4) {
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
        brightness += (data[i] + data[i + 1] + data[i + 2]) / 3;
      }
      r /= pixels;
      g /= pixels;
      b /= pixels;
      brightness /= pixels;

      resolve({
        width: img.naturalWidth,
        height: img.naturalHeight,
        aspectRatio: img.naturalWidth / img.naturalHeight,
        avgColor: { r, g, b },
        brightness,
        url,
      });
    };
    img.onerror = reject;
    img.src = url;
  });
}

export function compareImages(idStats, selfieStats) {
  const colorDist = Math.sqrt(
    Math.pow(idStats.avgColor.r - selfieStats.avgColor.r, 2) +
      Math.pow(idStats.avgColor.g - selfieStats.avgColor.g, 2) +
      Math.pow(idStats.avgColor.b - selfieStats.avgColor.b, 2)
  );
  // Max possible distance across 3 channels of 0-255 is ~441.
  const colorSimilarity = Math.max(0, 1 - colorDist / 300);
  const brightnessDelta = Math.abs(idStats.brightness - selfieStats.brightness) / 255;
  const brightnessSimilarity = Math.max(0, 1 - brightnessDelta);

  const matchScore = Math.round((colorSimilarity * 0.7 + brightnessSimilarity * 0.3) * 100);

  return {
    matchScore: Math.min(matchScore, 97), // never claim near-certainty on a colour heuristic
    colorSimilarity: Math.round(colorSimilarity * 100),
    brightnessSimilarity: Math.round(brightnessSimilarity * 100),
  };
}

// Deterministic mock OCR — derives plausible-looking (fake) field values
// from the file so the same upload always yields the same "extraction".
export function mockExtractFields(file) {
  let hash = 0;
  const str = `${file.name}${file.size}`;
  for (let i = 0; i < str.length; i++) hash = (hash * 31 + str.charCodeAt(i)) >>> 0;

  const names = ["Aarav Sharma", "Isha Verma", "Rohan Mehta", "Ananya Iyer", "Kabir Singh"];
  const states = ["Delhi", "Maharashtra", "Karnataka", "Tamil Nadu", "West Bengal"];

  const name = names[hash % names.length];
  const state = states[(hash >> 3) % states.length];
  const dobYear = 1988 + (hash % 20);
  const dobMonth = String(1 + (hash % 12)).padStart(2, "0");
  const dobDay = String(1 + (hash % 28)).padStart(2, "0");
  const idNumber = `${1000 + (hash % 8999)} ${2000 + ((hash >> 2) % 7999)} ${3000 + ((hash >> 4) % 6999)}`;

  return {
    name,
    dob: `${dobDay}-${dobMonth}-${dobYear}`,
    idNumber,
    state,
  };
}
