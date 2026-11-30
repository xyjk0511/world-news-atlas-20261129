import { PALETTE, SPAIN_ELECTION, SPAIN_TOTAL_SEATS } from './stories.mjs';

// 7 concentric rows summing to exactly 350 seats
const ROW_COUNTS = Object.freeze([32, 37, 43, 49, 56, 63, 70]);

function generateSeatCoordinates(cx, cy, innerR, outerR) {
  const rows = ROW_COUNTS.length;
  const seats = [];
  for (let r = 0; r < rows; r += 1) {
    const count = ROW_COUNTS[r];
    const radius = innerR + ((outerR - innerR) * r) / (rows - 1);
    for (let i = 0; i < count; i += 1) {
      // Angle goes from PI (left) to 0 (right)
      const angle = Math.PI - (i / (count - 1)) * Math.PI;
      const x = cx + radius * Math.cos(angle);
      const y = cy - radius * Math.sin(angle);
      seats.push({ x, y, angle, radius });
    }
  }
  // Sort left-to-right by angle descending (PI -> 0), then inner-to-outer radius
  return seats.sort((a, b) => {
    const angleDiff = b.angle - a.angle;
    if (Math.abs(angleDiff) > 1e-4) return angleDiff;
    return a.radius - b.radius;
  });
}

export function buildHemicycleSvg(width = 388, height = 168) {
  const sumRows = ROW_COUNTS.reduce((a, b) => a + b, 0);
  if (sumRows !== 350 || SPAIN_TOTAL_SEATS !== 350) {
    throw new Error(`Expected 350 seats, got rows=${sumRows}, parties=${SPAIN_TOTAL_SEATS}`);
  }

  const cx = width / 2;
  const cy = height - 10;
  const outerR = Math.min(width / 2 - 14, height - 30);
  const innerR = outerR * 0.43;
  const coords = generateSeatCoordinates(cx, cy, innerR, outerR);

  // Build ordered color array matching 350 seats (left-to-right: PSOE -> FA -> Others -> UPN -> PP -> Vox)
  const seatColors = [];
  for (const party of SPAIN_ELECTION.parties) {
    for (let i = 0; i < party.seats; i += 1) {
      seatColors.push(party.color);
    }
  }

  const dots = coords
    .map(
      (pt, idx) =>
        `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="3.2" fill="${seatColors[idx]}" />`
    )
    .join('');

  // Majority threshold line (176 of 350 -> just right of center vertical axis)
  const majAngle = Math.PI - (175.5 / 349) * Math.PI;
  const x1 = cx + (innerR - 12) * Math.cos(majAngle);
  const y1 = cy - (innerR - 12) * Math.sin(majAngle);
  const x2 = cx + (outerR + 8) * Math.cos(majAngle);
  const y2 = cy - (outerR + 8) * Math.sin(majAngle);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Spain Congress 350-seat hemicycle chart with 176 majority line">
  ${dots}
  <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${PALETTE.ink}" stroke-width="1.4" stroke-dasharray="3.5,2.5" />
  <text x="${(x2 + 2).toFixed(1)}" y="${(y2 - 3).toFixed(1)}" text-anchor="middle" font-family="Bahnschrift,'Segoe UI',Arial,sans-serif" font-size="10.5" font-weight="700" letter-spacing="0.05em" fill="${PALETTE.ink}">176 MAJORITY</text>
  <text x="${cx.toFixed(1)}" y="${(cy - 14).toFixed(1)}" text-anchor="middle" font-family="Bahnschrift,'Segoe UI',Arial,sans-serif" font-size="20" font-weight="700" fill="${PALETTE.ink}">350</text>
  <text x="${cx.toFixed(1)}" y="${(cy - 2).toFixed(1)}" text-anchor="middle" font-family="Bahnschrift,'Segoe UI',Arial,sans-serif" font-size="8.2" font-weight="700" letter-spacing="0.04em" fill="${PALETTE.muted}">CONGRESS SEATS</text>
</svg>`;
}
