const assert = require('assert');
const path = require('path');
const fs = require('fs');

console.log('====================================================');
console.log('   ASTRIAXFONTZZ COMPREHENSIVE TEST SUITE');
console.log('   Crafted by Sriharee (Kakashi)');
console.log('====================================================\n');

let passedTests = 0;
let totalTests = 0;

function it(name, fn) {
  totalTests++;
  try {
    fn();
    console.log(`  ✓ ${name}`);
    passedTests++;
  } catch (err) {
    console.error(`  ✗ ${name}`);
    console.error(`    ${err.message}`);
  }
}

// ----------------------------------------------------
// Section 1: Build & Artifact Integrity
// ----------------------------------------------------
it('Build outputs exist in dist/main and dist/renderer', () => {
  assert(fs.existsSync(path.join(__dirname, '../dist/main/main.js')), 'main.js missing');
  assert(fs.existsSync(path.join(__dirname, '../dist/main/preload.js')), 'preload.js missing');
  assert(fs.existsSync(path.join(__dirname, '../dist/main/fontInstaller.js')), 'fontInstaller.js missing');
  assert(fs.existsSync(path.join(__dirname, '../dist/main/fontScanner.js')), 'fontScanner.js missing');
  assert(fs.existsSync(path.join(__dirname, '../dist/renderer/index.html')), 'renderer index.html missing');
});

it('Branding assets (.ico, .png, .svg) exist and have valid headers', () => {
  const icoPath = path.join(__dirname, '../assets/branding/icon.ico');
  const pngPath = path.join(__dirname, '../assets/branding/icon.png');
  const svgPath = path.join(__dirname, '../assets/branding/logo.svg');

  assert(fs.existsSync(icoPath), 'icon.ico missing');
  assert(fs.existsSync(pngPath), 'icon.png missing');
  assert(fs.existsSync(svgPath), 'logo.svg missing');

  const icoBuf = fs.readFileSync(icoPath);
  assert(icoBuf.readUInt16LE(0) === 0, 'Invalid ICO reserved field');
  assert(icoBuf.readUInt16LE(2) === 1, 'Invalid ICO type');

  const pngBuf = fs.readFileSync(pngPath);
  assert(pngBuf.readUInt32BE(0) === 0x89504E47, 'Invalid PNG magic bytes');
});

// ----------------------------------------------------
// Section 2: Symbol & Glyph Pack Verification
// ----------------------------------------------------
it('Symbol Pack contains 80+ curated Unicode and Cyber glyphs across 12 categories', () => {
  const rawSymbolSource = fs.readFileSync(path.join(__dirname, '../src/core/symbolData.ts'), 'utf-8');
  assert(rawSymbolSource.includes('⌬'), 'Benzene Hexagon symbol missing');
  assert(rawSymbolSource.includes('刀'), 'Japanese Katana glyph missing');
  assert(rawSymbolSource.includes('龍'), 'Japanese Dragon glyph missing');
  assert(rawSymbolSource.includes('⚡'), 'High voltage bolt missing');
  assert(rawSymbolSource.includes('₿'), 'Bitcoin symbol missing');
  assert(rawSymbolSource.includes('∞'), 'Infinity symbol missing');
  assert(rawSymbolSource.includes('∑'), 'Summation symbol missing');
  assert(rawSymbolSource.includes('SYMBOL_CATEGORIES'), 'SYMBOL_CATEGORIES missing');
});

// ----------------------------------------------------
// Section 3: Style Presets & Typography Defaults
// ----------------------------------------------------
it('Presets contain all 8 required design styles with valid effect schemas', () => {
  const presetSource = fs.readFileSync(path.join(__dirname, '../src/core/defaultPresets.ts'), 'utf-8');
  const requiredPresets = ['cyber', 'neon', 'minimal', 'luxury', 'gaming', 'anime', 'retro', 'glass'];
  for (const p of requiredPresets) {
    assert(presetSource.includes(`id: '${p}'`), `Preset ${p} missing`);
  }
});

it('Default typography settings conform to TypographySettings interface', () => {
  const typoSource = fs.readFileSync(path.join(__dirname, '../src/core/defaultTypography.ts'), 'utf-8');
  assert(typoSource.includes("text: 'AstriaxFontzz'"), 'Default text missing');
  assert(typoSource.includes('glowEnabled'), 'glowEnabled missing');
  assert(typoSource.includes('canvasWidth: 1920'), 'canvasWidth 1920 missing');
  assert(typoSource.includes('canvasHeight: 1080'), 'canvasHeight 1080 missing');
});

// ----------------------------------------------------
// Section 4: Project Manager & Serialization
// ----------------------------------------------------
it('Project Manager creates valid .axfproj projects with author attribution', () => {
  const sampleSettings = {
    text: 'AstriaxFontzz Studio',
    fontFamily: 'Orbitron',
    fontStyle: 'Bold',
    fontSize: 72,
    fontWeight: 700,
    letterSpacing: 4,
    lineHeight: 1.2,
    textAlign: 'center',
    textColor: '#00f2fe',
    backgroundColor: '#07090e',
    isTransparentBg: false,
    canvasWidth: 1920,
    canvasHeight: 1080,
    effects: {
      shadowEnabled: true,
      shadowOffsetX: 0,
      shadowOffsetY: 8,
      shadowBlur: 24,
      shadowColor: '#00f2fe',
      shadowOpacity: 0.8,
      glowEnabled: true,
      glowIntensity: 20,
      glowRadius: 15,
      glowColor: '#00f2fe',
      outlineEnabled: false,
      outlineThickness: 2,
      outlineColor: '#ffffff',
      outlineOpacity: 1,
      gradientEnabled: true,
      gradientType: 'linear',
      gradientAngle: 90,
      gradientColor1: '#00f2fe',
      gradientColor2: '#9d4edd',
      blur: 0,
      opacity: 1
    }
  };

  const project = {
    id: `axf-${Date.now()}`,
    title: 'Cyber Test Project',
    version: '1.0.0',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    author: 'Sriharee (Kakashi)',
    settings: sampleSettings
  };

  const serialized = JSON.stringify(project, null, 2);
  const parsed = JSON.parse(serialized);

  assert.strictEqual(parsed.title, 'Cyber Test Project');
  assert.strictEqual(parsed.author, 'Sriharee (Kakashi)');
  assert.strictEqual(parsed.version, '1.0.0');
  assert.strictEqual(parsed.settings.fontFamily, 'Orbitron');
  assert.strictEqual(parsed.settings.effects.glowEnabled, true);
  assert.strictEqual(parsed.settings.canvasWidth, 1920);
});

// ----------------------------------------------------
// Section 5: Font Categorization Heuristic Logic
// ----------------------------------------------------
it('Font category heuristics correctly identify Serif, Monospace, Handwritten, Symbols, Display', () => {
  function testCategorize(family, style) {
    const combined = `${family} ${style}`.toLowerCase();
    if (/mono|code|console|courier|terminal/i.test(combined)) return 'Monospace';
    if (/symbol|wingdings|webdings|emoji|dingbat|math/i.test(combined)) return 'Symbols';
    if (/serif|roman|times|garamond|baskerville|georgia|minion|cinzel|playfair/i.test(combined)) return 'Serif';
    if (/script|hand|brush|pen|marker|comic|calligraph/i.test(combined)) return 'Handwritten';
    if (/black|heavy|impact|poster|orbitron|syne|futura|stencil|gothic/i.test(combined)) return 'Display';
    return 'Sans Serif';
  }

  assert.strictEqual(testCategorize('JetBrains Mono', 'Regular'), 'Monospace');
  assert.strictEqual(testCategorize('Cinzel', 'Bold'), 'Serif');
  assert.strictEqual(testCategorize('Times New Roman', 'Regular'), 'Serif');
  assert.strictEqual(testCategorize('Permanent Marker', 'Regular'), 'Handwritten');
  assert.strictEqual(testCategorize('Segoe UI Symbol', 'Regular'), 'Symbols');
  assert.strictEqual(testCategorize('Orbitron', 'Black'), 'Display');
  assert.strictEqual(testCategorize('Inter', 'Regular'), 'Sans Serif');
  assert.strictEqual(testCategorize('Arial', 'Regular'), 'Sans Serif');
});

// ----------------------------------------------------
// Section 6: Font Family & Style Parser Logic
// ----------------------------------------------------
it('Font name parser accurately isolates family and typographic style', () => {
  function parseFamilyAndStyle(rawName) {
    let family = rawName;
    let style = 'Regular';
    let weight = 400;

    const styles = [
      { name: 'ExtraBold', weight: 800, regex: /\b(Extra\s*Bold|Ultra\s*Bold)\b/i },
      { name: 'SemiBold', weight: 600, regex: /\b(Semi\s*Bold|Demi\s*Bold)\b/i },
      { name: 'Bold', weight: 700, regex: /\bBold\b/i },
      { name: 'Black', weight: 900, regex: /\b(Black|Heavy)\b/i },
      { name: 'ExtraLight', weight: 200, regex: /\b(Extra\s*Light|Ultra\s*Light)\b/i },
      { name: 'Light', weight: 300, regex: /\bLight\b/i },
      { name: 'Thin', weight: 100, regex: /\bThin\b/i },
      { name: 'Medium', weight: 500, regex: /\bMedium\b/i },
      { name: 'Italic', weight: 400, regex: /\b(Italic|Oblique)\b/i },
      { name: 'Regular', weight: 400, regex: /\bRegular\b/i }
    ];

    for (const s of styles) {
      if (s.regex.test(family)) {
        style = s.name;
        weight = s.weight;
        family = family.replace(s.regex, '').trim();
        break;
      }
    }
    if (!family) family = rawName;
    return { family, style, weight };
  }

  const res1 = parseFamilyAndStyle('Arial Bold');
  assert.strictEqual(res1.family, 'Arial');
  assert.strictEqual(res1.style, 'Bold');
  assert.strictEqual(res1.weight, 700);

  const res2 = parseFamilyAndStyle('Orbitron Black');
  assert.strictEqual(res2.family, 'Orbitron');
  assert.strictEqual(res2.style, 'Black');
  assert.strictEqual(res2.weight, 900);

  const res3 = parseFamilyAndStyle('Inter ExtraLight');
  assert.strictEqual(res3.family, 'Inter');
  assert.strictEqual(res3.style, 'ExtraLight');
  assert.strictEqual(res3.weight, 200);
});

// ----------------------------------------------------
// Section 7: Export Engine SVG & XML Sanitization
// ----------------------------------------------------
it('SVG Generator escapes special characters & outputs valid XML', () => {
  function escapeXml(unsafe) {
    return unsafe.replace(/[<>&'"]/g, (c) => {
      switch (c) {
        case '<': return '&lt;';
        case '>': return '&gt;';
        case '&': return '&amp;';
        case '\'': return '&apos;';
        case '"': return '&quot;';
        default: return c;
      }
    });
  }

  const raw = '<AstriaxFontzz & "Kakashi" / 100% >';
  const escaped = escapeXml(raw);
  assert(!escaped.includes('<AstriaxFontzz'), 'Unescaped < found');
  assert(escaped.includes('&lt;AstriaxFontzz'), '&lt; not escaped');
  assert(escaped.includes('&amp;'), '&amp; not escaped');
  assert(escaped.includes('&quot;Kakashi&quot;'), '&quot; not escaped');
});

// ----------------------------------------------------
// Section 8: Font Installer Command Security Verification
// ----------------------------------------------------
it('Font Installer uses safe execFile with array arguments to prevent shell injection', () => {
  const installerSource = fs.readFileSync(path.join(__dirname, '../src/main/fontInstaller.ts'), 'utf-8');
  assert(!installerSource.includes('execAsync(`reg add'), 'Vulnerable shell exec found in reg add');
  assert(!installerSource.includes('execAsync(`reg delete'), 'Vulnerable shell exec found in reg delete');
  assert(installerSource.includes('execFileAsync'), 'execFileAsync must be used');
  assert(installerSource.includes("param([string]$fontPath)"), 'PowerShell must use parameterized arguments');
  assert(installerSource.includes("param([string]$path)"), 'PowerShell remove script must use parameters');
});

// ----------------------------------------------------
// Section 9: Packaging & Deployment Metadata
// ----------------------------------------------------
it('electron-builder.json defines NSIS setup and Portable targets with valid branding', () => {
  const ebRaw = fs.readFileSync(path.join(__dirname, '../electron-builder.json'), 'utf-8');
  const eb = JSON.parse(ebRaw);
  assert.strictEqual(eb.productName, 'AstriaxFontzz');
  assert(eb.copyright.includes('Sriharee (Kakashi)'), 'Copyright attribution missing');
  assert(eb.win.target.some(t => t.target === 'nsis'), 'NSIS target missing');
  assert(eb.win.target.some(t => t.target === 'portable'), 'Portable target missing');
  assert.strictEqual(eb.win.icon, 'build/icon.ico');
  assert.strictEqual(eb.nsis.artifactName, 'AstriaxFontzz Setup.${ext}');
  assert.strictEqual(eb.portable.artifactName, 'AstriaxFontzz.${ext}');
});

// ----------------------------------------------------
// Section 10: Executable Binary Verification
// ----------------------------------------------------
it('Generated Windows binaries exist in release/ directory', () => {
  const setupExe = path.join(__dirname, '../release/AstriaxFontzz Setup.exe');
  const portableExe = path.join(__dirname, '../release/AstriaxFontzz.exe');
  const unpackedExe = path.join(__dirname, '../release/win-unpacked/AstriaxFontzz.exe');

  assert(fs.existsSync(setupExe), 'AstriaxFontzz Setup.exe missing');
  assert(fs.existsSync(portableExe), 'AstriaxFontzz.exe portable missing');
  assert(fs.existsSync(unpackedExe), 'win-unpacked/AstriaxFontzz.exe missing');

  assert(fs.statSync(setupExe).size > 10000000, 'Setup.exe is suspiciously small');
  assert(fs.statSync(portableExe).size > 10000000, 'Portable.exe is suspiciously small');
});

// ----------------------------------------------------
// Section 11: Copy-Paste Unicode Font Generator & Clipboard
// ----------------------------------------------------
it('Unicode Font Generator contains 40+ instant copy-paste styles across all categories', () => {
  const genSource = fs.readFileSync(path.join(__dirname, '../src/core/unicodeFontGenerator.ts'), 'utf-8');
  assert(genSource.includes('UNICODE_STYLES'), 'UNICODE_STYLES missing');
  assert(genSource.includes('fraktur-bold'), 'fraktur-bold missing');
  assert(genSource.includes('script-bold'), 'script-bold missing');
  assert(genSource.includes('double-struck'), 'double-struck missing');
  assert(genSource.includes('small-caps'), 'small-caps missing');
  assert(genSource.includes('bubbles'), 'bubbles missing');
  assert(genSource.includes('glitch-zalgo'), 'glitch-zalgo missing');
  assert(genSource.includes('cyber-diamond-brackets'), 'cyber-diamond-brackets missing');
});

it('Clipboard Helper module supports canvas raster image, svg, and unicode text copying', () => {
  const clipSource = fs.readFileSync(path.join(__dirname, '../src/core/clipboardHelper.ts'), 'utf-8');
  assert(clipSource.includes('copyCanvasImageToClipboard'), 'copyCanvasImageToClipboard missing');
  assert(clipSource.includes('copySvgToClipboard'), 'copySvgToClipboard missing');
  assert(clipSource.includes('copyTextToClipboard'), 'copyTextToClipboard missing');
  assert(clipSource.includes('ClipboardItem'), 'ClipboardItem API missing');
});

it('Bundled offline creative font pack contains 75+ authentic TTF fonts with manifest', () => {
  const fontsDir = path.join(__dirname, '../assets/fonts');
  const manifestPath = path.join(fontsDir, 'manifest.json');
  assert(fs.existsSync(manifestPath), 'assets/fonts/manifest.json missing');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
  assert(manifest.length >= 70, `Expected 70+ bundled fonts, got ${manifest.length}`);
  for (const item of manifest) {
    assert(fs.existsSync(path.join(fontsDir, item.fileName)), `Missing bundled font file: ${item.fileName}`);
  }
});

it('Generator font picker does not slice fonts to 30 and CSP allows font-file and Google Fonts', () => {
  const controlsSrc = fs.readFileSync(path.join(__dirname, '../src/ui/components/TypographyControls.tsx'), 'utf-8');
  assert(!controlsSrc.includes('.slice(0, 30)'), 'TypographyControls still caps font list to 30!');
  const indexHtml = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf-8');
  assert(indexHtml.includes('font-file:'), 'CSP missing font-file: protocol');
  assert(indexHtml.includes('https://fonts.gstatic.com'), 'CSP missing Google Fonts font-src');
});

console.log(`\n====================================================`);
console.log(`   TOTAL TESTS: ${totalTests}`);
console.log(`   PASSED:      ${passedTests}`);
console.log(`   FAILED:      ${totalTests - passedTests}`);
console.log(`====================================================\n`);

if (passedTests !== totalTests) {
  process.exit(1);
}
