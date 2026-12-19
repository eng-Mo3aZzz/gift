/**
 * The certificate is painted on a canvas so that what Salma sees on screen
 * is exactly the image she downloads.
 */
export const CERT_W = 1800;
export const CERT_H = 2400;

export const CERTIFICATE = {
  title: "CERTIFICATE OF EXCELLENCE",
  award: "THE BRILLIANT MIND AWARD",
  presentedTo: "Proudly Presented To",
  recipient: "SALMA HOSSAM",
  recognition: [
    "In Recognition of Outstanding Intelligence,",
    "Dedication, Hard Work & Academic Excellence.",
  ],
  awarded: ["Awarded to an extraordinary mind", "with a bright future ahead."],
  specialTitle: "\u201CFuture Artificial Intelligence Engineer\u201D",
  presenter: "Moaz Mohamed",
} as const;

export function formatCertificateDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

const SERIF = '"Cormorant Garamond", "Times New Roman", serif';
const SANS = '"Jost", "Helvetica Neue", sans-serif';
const SCRIPT = '"Great Vibes", "Snell Roundhand", cursive';

const INK = "#5b3d42";
const INK_SOFT = "#7d5a5e";
const ROSE_GOLD = "#b97f6f";
const ROSE_GOLD_LIGHT = "#e0b3a2";
const BLUSH = "#f4cdd4";
const GOLD = "#c9a25c";

export async function loadCertificateFonts() {
  const specs = [
    `600 80px ${SERIF}`,
    `500 50px ${SERIF}`,
    `italic 500 50px ${SERIF}`,
    `italic 600 50px ${SERIF}`,
    `500 30px ${SANS}`,
    `100px ${SCRIPT}`,
  ];
  const all = Promise.all(specs.map((s) => document.fonts.load(s)));
  const timeout = new Promise((resolve) => setTimeout(resolve, 4000));
  await Promise.race([all, timeout]);
}

type Ctx = CanvasRenderingContext2D;

interface TextOptions {
  font: string;
  size: number;
  weight?: number;
  italic?: boolean;
  color: string | CanvasGradient;
  spacing?: number;
  maxWidth?: number;
}

function drawText(ctx: Ctx, str: string, x: number, y: number, o: TextOptions) {
  const spacing = o.spacing ?? 0;
  let size = o.size;
  const setFont = () => {
    ctx.font = `${o.italic ? "italic " : ""}${o.weight ?? 400} ${size}px ${o.font}`;
    ctx.letterSpacing = `${spacing}px`;
  };
  setFont();
  if (o.maxWidth) {
    while (ctx.measureText(str).width > o.maxWidth && size > 12) {
      size -= 2;
      setFont();
    }
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = o.color;
  // letter-spacing adds a trailing gap after the last glyph; shift to keep it optically centred
  ctx.fillText(str, x + spacing / 2, y);
  ctx.letterSpacing = "0px";
}

function flower(ctx: Ctx, x: number, y: number, r: number, turn = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(turn);
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / 5);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.56, r * 0.36, r * 0.56, 0, 0, Math.PI * 2);
    ctx.fillStyle = BLUSH;
    ctx.fill();
    ctx.lineWidth = Math.max(1, r * 0.05);
    ctx.strokeStyle = ROSE_GOLD;
    ctx.stroke();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2);
  ctx.fillStyle = GOLD;
  ctx.fill();
  ctx.restore();
}

function sparkle(ctx: Ctx, x: number, y: number, r: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const rad = i % 2 === 0 ? r : r * 0.22;
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fillStyle = GOLD;
  ctx.globalAlpha = 0.75;
  ctx.fill();
  ctx.restore();
}

function leaf(ctx: Ctx, x: number, y: number, angle: number, len: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len / 2, -len * 0.3, len, 0);
  ctx.quadraticCurveTo(len / 2, len * 0.3, 0, 0);
  ctx.fillStyle = ROSE_GOLD;
  ctx.globalAlpha = 0.5;
  ctx.fill();
  ctx.restore();
}

function branch(ctx: Ctx) {
  const p = [
    [78, 66],
    [160, 18],
    [250, 100],
    [356, 50],
  ] as const;
  ctx.beginPath();
  ctx.moveTo(p[0][0], p[0][1]);
  ctx.bezierCurveTo(p[1][0], p[1][1], p[2][0], p[2][1], p[3][0], p[3][1]);
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.strokeStyle = ROSE_GOLD;
  ctx.stroke();

  const at = (t: number, k: 0 | 1) => {
    const u = 1 - t;
    return (
      u * u * u * p[0][k] + 3 * u * u * t * p[1][k] + 3 * u * t * t * p[2][k] + t * t * t * p[3][k]
    );
  };
  [0.2, 0.36, 0.52, 0.68, 0.84].forEach((t, i) => {
    const x = at(t, 0);
    const y = at(t, 1);
    const dx = at(t + 0.01, 0) - x;
    const dy = at(t + 0.01, 1) - y;
    const tangent = Math.atan2(dy, dx);
    leaf(ctx, x, y, tangent + (i % 2 === 0 ? -0.85 : 0.85), 40 - i * 3);
  });
  flower(ctx, p[3][0] + 14, p[3][1] - 4, 17, 0.4);
  ctx.beginPath();
  ctx.arc(p[3][0] + 52, p[3][1] - 2, 4, 0, Math.PI * 2);
  ctx.arc(p[3][0] + 72, p[3][1] - 2, 2.5, 0, Math.PI * 2);
  ctx.fillStyle = GOLD;
  ctx.fill();
}

function corner(ctx: Ctx) {
  branch(ctx);
  ctx.save();
  ctx.transform(0, 1, 1, 0, 0, 0);
  branch(ctx);
  ctx.restore();
  flower(ctx, 60, 60, 34, 0.2);
  flower(ctx, 118, 118, 15, 0.9);
}

function divider(ctx: Ctx, x: number, y: number, width: number) {
  const half = width / 2;
  const grad = ctx.createLinearGradient(x - half, 0, x + half, 0);
  grad.addColorStop(0, "rgba(185,127,111,0)");
  grad.addColorStop(0.3, ROSE_GOLD);
  grad.addColorStop(0.7, ROSE_GOLD);
  grad.addColorStop(1, "rgba(185,127,111,0)");
  ctx.strokeStyle = grad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x - half, y);
  ctx.lineTo(x - 34, y);
  ctx.moveTo(x + 34, y);
  ctx.lineTo(x + half, y);
  ctx.stroke();
  flower(ctx, x, y, 15);
}

function seal(ctx: Ctx, x: number, y: number, r: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.shadowColor = "rgba(120, 82, 30, 0.35)";
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 8;
  const scallops = 36;
  ctx.beginPath();
  for (let i = 0; i <= scallops * 2; i++) {
    const rad = i % 2 === 0 ? r : r * 0.93;
    const a = (i * Math.PI) / scallops;
    ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  const g = ctx.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.05, 0, 0, r);
  g.addColorStop(0, "#fbeec4");
  g.addColorStop(0.45, "#e2c079");
  g.addColorStop(1, "#b98a3e");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.shadowColor = "transparent";

  ctx.beginPath();
  ctx.arc(0, 0, r * 0.8, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255, 247, 220, 0.85)";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.7, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(150, 105, 40, 0.6)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r * 0.4 : r * 0.17;
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    ctx.lineTo(Math.cos(a) * rad, Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fillStyle = "rgba(255, 248, 224, 0.92)";
  ctx.fill();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r * 0.55, Math.sin(a) * r * 0.55, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 248, 224, 0.85)";
    ctx.fill();
  }
  ctx.restore();
}

export function drawCertificate(canvas: HTMLCanvasElement, date: Date) {
  canvas.width = CERT_W;
  canvas.height = CERT_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const cx = CERT_W / 2;

  // Paper
  const paper = ctx.createRadialGradient(cx, CERT_H * 0.42, 200, cx, CERT_H / 2, CERT_H * 0.75);
  paper.addColorStop(0, "#fffcf5");
  paper.addColorStop(0.7, "#fbf5ea");
  paper.addColorStop(1, "#f3e8d8");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, CERT_W, CERT_H);

  // Borders
  const borderGrad = ctx.createLinearGradient(0, 0, CERT_W, CERT_H);
  borderGrad.addColorStop(0, ROSE_GOLD);
  borderGrad.addColorStop(0.5, ROSE_GOLD_LIGHT);
  borderGrad.addColorStop(1, ROSE_GOLD);
  ctx.strokeStyle = borderGrad;
  ctx.lineWidth = 5;
  ctx.strokeRect(64, 64, CERT_W - 128, CERT_H - 128);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(86, 86, CERT_W - 172, CERT_H - 172);

  // Floral corners
  const inset = 86;
  const corners: Array<[number, number, number, number]> = [
    [inset, inset, 1, 1],
    [CERT_W - inset, inset, -1, 1],
    [inset, CERT_H - inset, 1, -1],
    [CERT_W - inset, CERT_H - inset, -1, -1],
  ];
  for (const [x, y, sx, sy] of corners) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sx, sy);
    corner(ctx);
    ctx.restore();
  }

  // Scattered golden stars
  const stars: Array<[number, number, number]> = [
    [330, 610, 13],
    [1470, 590, 15],
    [250, 1210, 11],
    [1550, 1260, 13],
    [400, 1640, 10],
    [1400, 1630, 12],
    [690, 250, 9],
    [1110, 250, 9],
    [560, 2230, 9],
    [1240, 2230, 9],
  ];
  for (const [x, y, r] of stars) sparkle(ctx, x, y, r);

  // Heading
  divider(ctx, cx, 250, 300);
  drawText(ctx, CERTIFICATE.title, cx, 400, {
    font: SERIF,
    size: 88,
    weight: 600,
    color: INK,
    spacing: 9,
    maxWidth: 1380,
  });
  drawText(ctx, CERTIFICATE.award, cx, 492, {
    font: SANS,
    size: 40,
    weight: 500,
    color: ROSE_GOLD,
    spacing: 14,
    maxWidth: 1300,
  });
  divider(ctx, cx, 572, 520);

  // Recipient
  drawText(ctx, CERTIFICATE.presentedTo, cx, 712, {
    font: SERIF,
    size: 54,
    weight: 500,
    italic: true,
    color: INK_SOFT,
  });
  const nameGrad = ctx.createLinearGradient(cx - 560, 0, cx + 560, 0);
  nameGrad.addColorStop(0, "#a96a5b");
  nameGrad.addColorStop(0.5, "#d59c8a");
  nameGrad.addColorStop(1, "#a96a5b");
  drawText(ctx, CERTIFICATE.recipient, cx, 892, {
    font: SERIF,
    size: 156,
    weight: 600,
    color: nameGrad,
    spacing: 12,
    maxWidth: 1340,
  });
  divider(ctx, cx, 966, 760);

  // Citation
  CERTIFICATE.recognition.forEach((line, i) => {
    drawText(ctx, line, cx, 1100 + i * 72, {
      font: SERIF,
      size: 54,
      weight: 500,
      color: INK,
      maxWidth: 1300,
    });
  });
  CERTIFICATE.awarded.forEach((line, i) => {
    drawText(ctx, line, cx, 1300 + i * 66, {
      font: SERIF,
      size: 50,
      weight: 500,
      italic: true,
      color: INK_SOFT,
      maxWidth: 1300,
    });
  });

  // Special title
  drawText(ctx, "SPECIAL TITLE", cx, 1492, {
    font: SANS,
    size: 30,
    weight: 500,
    color: ROSE_GOLD,
    spacing: 12,
  });
  drawText(ctx, CERTIFICATE.specialTitle, cx, 1590, {
    font: SERIF,
    size: 76,
    weight: 600,
    italic: true,
    color: INK,
    maxWidth: 1340,
  });

  // Presented by / seal / date
  const rowY = 1880;
  const columns: Array<[number, string, string]> = [
    [450, "PRESENTED BY", CERTIFICATE.presenter],
    [1350, "DATE", formatCertificateDate(date)],
  ];
  for (const [x, label, value] of columns) {
    drawText(ctx, label, x, rowY - 44, {
      font: SANS,
      size: 27,
      weight: 500,
      color: ROSE_GOLD,
      spacing: 9,
    });
    drawText(ctx, value, x, rowY + 26, {
      font: SERIF,
      size: 54,
      weight: 600,
      color: INK,
      maxWidth: 440,
    });
    ctx.strokeStyle = ROSE_GOLD_LIGHT;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x - 210, rowY + 54);
    ctx.lineTo(x + 210, rowY + 54);
    ctx.stroke();
  }
  seal(ctx, cx, rowY - 6, 104);

  // Signature
  drawText(ctx, CERTIFICATE.presenter, cx, 2140, {
    font: SCRIPT,
    size: 118,
    color: "#8a5560",
  });
  ctx.strokeStyle = ROSE_GOLD;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 270, 2176);
  ctx.lineTo(cx + 270, 2176);
  ctx.stroke();
  drawText(ctx, "SIGNATURE", cx, 2218, {
    font: SANS,
    size: 24,
    weight: 500,
    color: ROSE_GOLD,
    spacing: 9,
  });
}
