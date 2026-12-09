import fs from 'node:fs/promises';
import path from 'node:path';
import { D2 } from '@terrastruct/d2';

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, 'content', 'diagrams');
const ICONS_DIR = path.join(SRC_DIR, 'icons');
const OUT_DIR = path.join(ROOT, 'public', 'diagrams');
const GENERATED_MODULE = path.join(ROOT, 'src', 'generated', 'diagrams.ts');

async function inlineLocalIcons(source) {
  const ICON_RE = /(?:"|')?(?:@icons\/|\.\/icons\/)([a-zA-Z0-9_-]+\.svg)(?:"|')?/g;
  const iconMatches = [...source.matchAll(ICON_RE)];
  if (iconMatches.length === 0) return source;

  const cache = new Map();
  for (const m of iconMatches) {
    const fileName = m[1];
    if (!cache.has(fileName)) {
      const iconPath = path.join(ICONS_DIR, fileName);
      const rawIcon = await fs.readFile(iconPath, 'utf-8');
      const dataUri = `"data:image/svg+xml;base64,${Buffer.from(rawIcon, 'utf-8').toString('base64')}"`;
      cache.set(fileName, dataUri);
    }
  }

  return source.replace(ICON_RE, (_, fileName) => cache.get(fileName));
}

function decodeD2Id(classAttr) {
  const firstToken = classAttr.trim().split(/\s+/)[0];
  if (!firstToken) return null;
  let decoded = '';
  try {
    decoded = Buffer.from(firstToken, 'base64').toString('utf-8');
  } catch {
    return null;
  }
  return /^[a-zA-Z0-9_]+(\.[a-zA-Z0-9_]+)*$/.test(decoded) ? decoded : null;
}

function getPathXRange(d) {
  const tokens = d.match(/[A-Za-z]|-?[\d.]+/g) || [];
  let minX = Infinity;
  let maxX = -Infinity;
  const addX = (x) => {
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
  };
  let i = 0;
  while (i < tokens.length) {
    const cmd = tokens[i];
    if (cmd === 'M' || cmd === 'L') {
      addX(Number(tokens[i + 1]));
      i += 3;
    } else if (cmd === 'H') {
      addX(Number(tokens[i + 1]));
      i += 2;
    } else if (cmd === 'V') {
      i += 2;
    } else if (cmd === 'C') {
      addX(Number(tokens[i + 1]));
      addX(Number(tokens[i + 3]));
      addX(Number(tokens[i + 5]));
      i += 7;
    } else {
      i += 1;
    }
  }
  return { minX, maxX };
}

function getNodeBodyBounds(shapeMarkup) {
  const rectMatch = shapeMarkup.match(
    /<rect\s+x="(-?[\d.]+)"\s+y="(-?[\d.]+)"\s+width="([\d.]+)"\s+height="([\d.]+)"/
  );
  if (rectMatch) {
    const x = Number(rectMatch[1]);
    const y = Number(rectMatch[2]);
    const w = Number(rectMatch[3]);
    const h = Number(rectMatch[4]);
    return { cx: x + w / 2, bodyTop: y, bodyBottom: y + h };
  }

  const paths = [...shapeMarkup.matchAll(/<path\s+d="([^"]+)"/g)].map((m) => m[1]);
  if (paths.length >= 2) {
    const { minX, maxX } = getPathXRange(paths[0]);
    const botMatch = paths[0].match(
      /V\s+(-?[\d.]+)\s+C\s+-?[\d.]+\s+(-?[\d.]+)\s+-?[\d.]+\s+(-?[\d.]+)/
    );
    const lidMatch = paths[1].match(/C\s+-?[\d.]+\s+(-?[\d.]+)/);
    if (Number.isFinite(minX) && Number.isFinite(maxX) && botMatch && lidMatch) {
      const yBot = Number(botMatch[1]);
      const yBotPeak = Number(botMatch[2]);
      const yLid = Number(lidMatch[1]);
      return {
        cx: (minX + maxX) / 2,
        bodyTop: yLid,
        bodyBottom: (yBot + yBotPeak) / 2,
      };
    }
  }

  return null;
}

function normalizeIconNodes(svg) {
  const leafRe =
    /(<g class="[^"]+" data-d2-id="[^"]+"><g class="shape">([\s\S]*?)<\/g>)((?:(?!<g\b)[\s\S])*?<\/g>)/g;

  return svg.replace(leafRe, (full, head, shapeMarkup, tail) => {
    if (!tail.includes('<image') || !tail.includes('<text')) return full;

    const bounds = getNodeBodyBounds(shapeMarkup);
    if (!bounds) return full;

    const fontMatch = tail.match(/font-size:(\d+(?:\.\d+)?)px/);
    const fontSize = fontMatch ? Number(fontMatch[1]) : 22;

    const iconSize = Math.round(fontSize * 1.15);
    const gap = Math.round(fontSize * 0.42);
    const textH = fontSize * 0.82;
    const totalH = iconSize + gap + textH;
    const startY = (bounds.bodyTop + bounds.bodyBottom - totalH) / 2;

    const imgX = Number((bounds.cx - iconSize / 2).toFixed(2));
    const imgY = Number(startY.toFixed(2));
    const textX = Number(bounds.cx.toFixed(2));
    const textY = Number((startY + iconSize + gap + textH).toFixed(2));

    let nextTail = tail.replace(
      /(<image\b[^>]*?)\sx="[^"]*"\s+y="[^"]*"\s+width="[^"]*"\s+height="[^"]*"/,
      `$1 x="${imgX}" y="${imgY}" width="${iconSize}" height="${iconSize}"`
    );
    nextTail = nextTail.replace(
      /(<text\b[^>]*?)\sx="[^"]*"\s+y="[^"]*"/,
      `$1 x="${textX}" y="${textY}"`
    );

    return `${head}${nextTail}`;
  });
}

function postProcessSvg(rawSvg) {
  let svg = rawSvg;
  // 强制移除矩形圆角，严格遵守 DESIGN.md 零圆角规范
  svg = svg.replace(/\srx="[^"]*"/g, ' rx="0"').replace(/\sry="[^"]*"/g, ' ry="0"');
  // 让 D2 外层背景透明，自然融入 #000000 画布，并居中对齐 + 注入固有宽高以支持 CSS max-height 等比缩放
  svg = svg.replace(/class="([^"]*fill-N7[^"]*)"/g, 'class="$1" style="fill:transparent"');
  svg = svg.replace('preserveAspectRatio="xMinYMin meet"', 'preserveAspectRatio="xMidYMid meet"');
  svg = svg.replace(
    /(<svg\b[^>]*?)\s+viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/,
    '$1 width="$2" height="$3" viewBox="0 0 $2 $3"'
  );
  // 为连线边标注添加纯黑描边护底，避免线条压字发糊
  svg = svg.replace(
    /\.text-italic\{([^}]*)\}/g,
    '.text-italic{$1;paint-order:stroke;stroke:#000000;stroke-width:5px;stroke-linejoin:round;}'
  );
  // 为每个可识别的 D2 节点注入 data-d2-id
  svg = svg.replace(/<g class="([^"]+)">/g, (match, classAttr) => {
    const id = decodeD2Id(classAttr);
    if (!id) return match;
    return `<g class="${classAttr}" data-d2-id="${id}">`;
  });
  // 统一归一化图标尺寸与 [图标上、文字下] 垂直居中排版
  svg = normalizeIconNodes(svg);
  return svg;
}

function detectLayout(source) {
  const m = source.match(/^#\s*layout:\s*(elk|dagre|tala)\b/m);
  return m ? m[1] : 'elk';
}

function injectCompactConfig(source, layout) {
  if (layout === 'elk' && !source.includes('d2-config')) {
    return `${source}\n\nvars: {\n  d2-config: {\n    layout-engine: elk\n    data: {\n      elk-nodeNodeBetweenLayers: 22\n      elk-edgeNodeBetweenLayers: 12\n      elk-padding: "[top=30,left=12,bottom=12,right=12]"\n      elk-nodeSelfLoop: 12\n    }\n  }\n}\n`;
  }
  return source;
}

async function writeGeneratedModule(svgMap) {
  await fs.mkdir(path.dirname(GENERATED_MODULE), { recursive: true });
  const ordered = Object.fromEntries(
    Object.entries(svgMap).sort(([a], [b]) => a.localeCompare(b))
  );
  const content = `// Auto-generated by scripts/build-diagrams.mjs. Do not edit manually.\nexport const DIAGRAM_SVGS: Record<string, string> = ${JSON.stringify(ordered, null, 2)};\n`;
  await fs.writeFile(GENERATED_MODULE, content, 'utf-8');
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const files = (await fs.readdir(SRC_DIR)).filter((f) => f.endsWith('.d2')).sort();
  const expectedSvgs = new Set(files.map((f) => f.replace(/\.d2$/, '.svg')));

  // 清理已移除 .d2 源文件对应的过期 .svg
  for (const existing of await fs.readdir(OUT_DIR)) {
    if (existing.endsWith('.svg') && !expectedSvgs.has(existing)) {
      await fs.unlink(path.join(OUT_DIR, existing));
      console.log(`[diagrams] Removed stale public/diagrams/${existing}`);
    }
  }

  if (files.length === 0) {
    await writeGeneratedModule({});
    console.log('[diagrams] No .d2 files found.');
    return;
  }

  const svgMap = {};
  const d2 = new D2();
  try {
    for (const file of files) {
      const srcPath = path.join(SRC_DIR, file);
      const slug = file.replace(/\.d2$/, '');
      const outName = `${slug}.svg`;
      const outPath = path.join(OUT_DIR, outName);
      const rawSource = await fs.readFile(srcPath, 'utf-8');
      const layout = detectLayout(rawSource);
      const source = injectCompactConfig(await inlineLocalIcons(rawSource), layout);

      const svg = await d2.renderSVG(source, {
        layout,
        themeID: 200,
        pad: 8,
        noXMLTag: true,
        salt: slug,
        themeOverrides: {
          n1: '#ededed',
          n2: '#a1a1a1',
          n3: '#666666',
          n4: '#2a2a2a',
          n5: '#141414',
          n6: '#0a0a0a',
          n7: '#000000',
          b1: '#ededed',
          b2: '#a1a1a1',
          b3: '#444444',
          b4: '#333333',
          b5: '#111111',
          b6: '#070707',
        },
      });

      const cleaned = postProcessSvg(svg);
      const vbMatch = cleaned.match(/viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/);
      let metrics = 'no-viewBox';
      if (vbMatch) {
        const w = Number(vbMatch[1]);
        const h = Number(vbMatch[2]);
        const ratio = (w / h).toFixed(2);
        metrics = `${w}x${h}, ratio ${ratio}`;
      }
      await fs.writeFile(outPath, cleaned, 'utf-8');
      svgMap[`/diagrams/${outName}`] = cleaned;
      console.log(`[diagrams] ${file} [${layout}]: ${metrics}`);
    }
  } finally {
    await d2.dispose();
  }
  await writeGeneratedModule(svgMap);
}

main().catch((err) => {
  console.error('[diagrams] Failed:', err);
  process.exit(1);
});
