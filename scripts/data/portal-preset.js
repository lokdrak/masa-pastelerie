/**
 * MASA Pastelerie — Preset exacto aprobado del Portal Tríptico SVG
 * Fuente bloqueada: masa-portal-preset-aprobado.json
 * NO alterar coordenadas, radios ni colores sin aprobación explícita.
 */

export const PORTAL_PRESET = {
  fontSerif: "'Bodoni Moda', 'Bodoni MT', 'Didot', 'Palatino Linotype', Georgia, serif",
  palette: {
    background: '#5E1D2D',
    creamDepth3D: '#EFE8DB',
    taupeDoor: '#BEB0A4',
    outlineDark: '#8B5662',
    outlineLight: '#EFE6DD',
    editorialCopy: '#F5DDE2',
    wordmark: '#F5D6DD',
    lowerShelfShadow: '#C7B6AE',
    lowerShelfShadowOpacity: 0.28,
  },
  pc: {
    masterSize: { width: 1500, height: 938 },
    viewBoxes: ['0 0 500 938', '500 0 500 938', '1000 0 500 938'],
    leftDoor: {
      cream: { cx: 145, topY: 344, r: 232, bottomY: 938 },
      taupe: { cx: 116, topY: 370, r: 232, bottomY: 938 },
    },
    rightDoor: {
      shadow: { leftX: 1096, cy: 237, r: 285, rightX: 1500 },
      cream: { leftX: 1056, cy: 205, r: 285, rightX: 1500 },
      taupe: { leftX: 1096, cy: 205, r: 285, rightX: 1500 },
    },
  },
  mobile: {
    masterSize: { width: 900, height: 1800 },
    viewBoxes: ['0 0 216 1800', '216 0 468 1800', '684 0 216 1800'],
    leftDoor: {
      cream: { cx: 46, topY: 948, r: 162, bottomY: 1800 },
      taupe: { cx: 24, topY: 974, r: 162, bottomY: 1800 },
    },
    rightDoor: {
      shadow: { leftX: 720, cy: 382, r: 390, rightX: 900 },
      cream: { leftX: 694, cy: 340, r: 390, rightX: 900 },
      taupe: { leftX: 720, cy: 340, r: 390, rightX: 900 },
    },
  },
};

export function archVertical(cx, topY, r, bottomY) {
  return `M ${cx - r},${bottomY} L ${cx - r},${topY + r} A ${r},${r} 0 0 1 ${cx + r},${topY + r} L ${cx + r},${bottomY} Z`;
}

export function archHorizontalRight(leftX, cy, r, rightX) {
  return `M ${rightX},${cy - r} L ${leftX + r},${cy - r} A ${r},${r} 0 0 0 ${leftX + r},${cy + r} L ${rightX},${cy + r} Z`;
}

export function buildPortalSvgMarkup(prefix, isMobile) {
  const clipLeftId = `${prefix}-clip-left`;
  const clipRightId = `${prefix}-clip-right`;
  const { palette, fontSerif } = PORTAL_PRESET;

  if (!isMobile) {
    const { leftDoor, rightDoor } = PORTAL_PRESET.pc;
    const leftCreamPath = archVertical(leftDoor.cream.cx, leftDoor.cream.topY, leftDoor.cream.r, leftDoor.cream.bottomY);
    const leftTaupePath = archVertical(leftDoor.taupe.cx, leftDoor.taupe.topY, leftDoor.taupe.r, leftDoor.taupe.bottomY);

    const rightShadowPath = archHorizontalRight(rightDoor.shadow.leftX, rightDoor.shadow.cy, rightDoor.shadow.r, rightDoor.shadow.rightX);
    const rightCreamPath = archHorizontalRight(rightDoor.cream.leftX, rightDoor.cream.cy, rightDoor.cream.r, rightDoor.cream.rightX);
    const rightTaupePath = archHorizontalRight(rightDoor.taupe.leftX, rightDoor.taupe.cy, rightDoor.taupe.r, rightDoor.taupe.rightX);

    return `
      <defs>
        <clipPath id="${clipLeftId}">
          <path d="${leftTaupePath}" />
        </clipPath>
        <clipPath id="${clipRightId}">
          <path d="${rightTaupePath}" />
        </clipPath>
      </defs>

      <rect x="0" y="0" width="1500" height="938" fill="${palette.background}" />

      <path d="${leftCreamPath}" fill="${palette.creamDepth3D}" />
      <path d="${leftTaupePath}" fill="${palette.taupeDoor}" />
      <g clip-path="url(#${clipLeftId})" font-family="${fontSerif}" font-weight="700" fill="none" stroke-linejoin="round">
        <text x="90" y="905" font-size="146" letter-spacing="-6" stroke="${palette.outlineDark}" stroke-width="1.4" transform="rotate(-90 90 905)">masa</text>
        <text x="206" y="758" font-size="146" letter-spacing="-6" stroke="${palette.outlineLight}" stroke-width="1.4" transform="rotate(-90 206 758)">masa</text>
        <text x="322" y="618" font-size="146" letter-spacing="-6" stroke="${palette.outlineDark}" stroke-width="1.4" transform="rotate(-90 322 618)">masa</text>
      </g>

      <path d="${rightShadowPath}" fill="${palette.lowerShelfShadow}" fill-opacity="${palette.lowerShelfShadowOpacity}" />
      <path d="${rightCreamPath}" fill="${palette.creamDepth3D}" />
      <path d="${rightTaupePath}" fill="${palette.taupeDoor}" />
      <g clip-path="url(#${clipRightId})" font-family="${fontSerif}" font-weight="700" fill="none" stroke-linejoin="round">
        <text x="1208" y="455" font-size="146" letter-spacing="-6" stroke="${palette.outlineDark}" stroke-width="1.4" transform="rotate(-90 1208 455)">masa</text>
        <text x="1324" y="340" font-size="146" letter-spacing="-6" stroke="${palette.outlineLight}" stroke-width="1.4" transform="rotate(-90 1324 340)">masa</text>
        <text x="1440" y="218" font-size="146" letter-spacing="-6" stroke="${palette.outlineDark}" stroke-width="1.4" transform="rotate(-90 1440 218)">masa</text>
      </g>

      <g font-family="${fontSerif}" font-weight="700" fill="${palette.editorialCopy}">
        <text x="72" y="162" font-size="39" letter-spacing="-0.5">Todo empieza en</text>
        <text x="72" y="208" font-size="39" letter-spacing="-0.5">una idea...</text>

        <text x="750" y="766" font-size="34" letter-spacing="-0.4" text-anchor="middle">...y se transforma en esencia</text>

        <text x="1418" y="654" font-size="39" letter-spacing="-0.5" text-anchor="end">Estamos por servir</text>
        <text x="1418" y="700" font-size="39" letter-spacing="-0.5" text-anchor="end">algo único</text>
      </g>

      <text x="750" y="540" font-family="${fontSerif}" font-weight="700" font-size="336" letter-spacing="-16" text-anchor="middle" fill="${palette.wordmark}">masa</text>
    `;
  }

  const { leftDoor, rightDoor } = PORTAL_PRESET.mobile;
  const mLeftCreamPath = archVertical(leftDoor.cream.cx, leftDoor.cream.topY, leftDoor.cream.r, leftDoor.cream.bottomY);
  const mLeftTaupePath = archVertical(leftDoor.taupe.cx, leftDoor.taupe.topY, leftDoor.taupe.r, leftDoor.taupe.bottomY);

  const mRightShadowPath = archHorizontalRight(rightDoor.shadow.leftX, rightDoor.shadow.cy, rightDoor.shadow.r, rightDoor.shadow.rightX);
  const mRightCreamPath = archHorizontalRight(rightDoor.cream.leftX, rightDoor.cream.cy, rightDoor.cream.r, rightDoor.cream.rightX);
  const mRightTaupePath = archHorizontalRight(rightDoor.taupe.leftX, rightDoor.taupe.cy, rightDoor.taupe.r, rightDoor.taupe.rightX);

  return `
    <defs>
      <clipPath id="${clipLeftId}">
        <path d="${mLeftTaupePath}" />
      </clipPath>
      <clipPath id="${clipRightId}">
        <path d="${mRightTaupePath}" />
      </clipPath>
    </defs>

    <rect x="0" y="0" width="900" height="1800" fill="${palette.background}" />

    <path d="${mLeftCreamPath}" fill="${palette.creamDepth3D}" />
    <path d="${mLeftTaupePath}" fill="${palette.taupeDoor}" />
    <g clip-path="url(#${clipLeftId})" font-family="${fontSerif}" font-weight="700" fill="none" stroke-linejoin="round">
      <text x="112" y="1720" font-size="168" letter-spacing="-6" stroke="${palette.outlineDark}" stroke-width="2.0" transform="rotate(-90 112 1720)">masa</text>
      <text x="112" y="1310" font-size="168" letter-spacing="-6" stroke="${palette.outlineLight}" stroke-width="2.0" transform="rotate(-90 112 1310)">masa</text>
    </g>

    <path d="${mRightShadowPath}" fill="${palette.lowerShelfShadow}" fill-opacity="${palette.lowerShelfShadowOpacity}" />
    <path d="${mRightCreamPath}" fill="${palette.creamDepth3D}" />
    <path d="${mRightTaupePath}" fill="${palette.taupeDoor}" />
    <g clip-path="url(#${clipRightId})" font-family="${fontSerif}" font-weight="700" fill="none" stroke-linejoin="round">
      <text x="822" y="685" font-size="162" letter-spacing="-6" stroke="${palette.outlineDark}" stroke-width="2.0" transform="rotate(-90 822 685)">masa</text>
      <text x="822" y="300" font-size="162" letter-spacing="-6" stroke="${palette.outlineLight}" stroke-width="2.0" transform="rotate(-90 822 300)">masa</text>
    </g>

    <g font-family="${fontSerif}" font-weight="700" fill="${palette.editorialCopy}">
      <text x="26" y="210" font-size="38" letter-spacing="-0.5">Todo</text>
      <text x="26" y="254" font-size="38" letter-spacing="-0.5">empieza</text>
      <text x="26" y="298" font-size="38" letter-spacing="-0.5">en una</text>
      <text x="26" y="342" font-size="38" letter-spacing="-0.5">idea...</text>

      <text x="450" y="1290" font-size="38" letter-spacing="-0.4" text-anchor="middle">...y se transforma</text>
      <text x="450" y="1338" font-size="38" letter-spacing="-0.4" text-anchor="middle">en esencia</text>

      <text x="876" y="1470" font-size="36" letter-spacing="-0.5" text-anchor="end">Estamos</text>
      <text x="876" y="1512" font-size="36" letter-spacing="-0.5" text-anchor="end">por servir</text>
      <text x="876" y="1554" font-size="36" letter-spacing="-0.5" text-anchor="end">algo único</text>
    </g>

    <text x="450" y="968" font-family="${fontSerif}" font-weight="700" font-size="312" letter-spacing="-14" text-anchor="middle" fill="${palette.wordmark}">masa</text>
  `;
}
