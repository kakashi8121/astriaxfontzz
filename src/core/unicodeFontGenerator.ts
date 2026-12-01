export interface UnicodeStyleItem {
  id: string;
  name: string;
  category: 'Gothic & Fraktur' | 'Script & Cursive' | 'Fancy & Bold' | 'Modern & Tech' | 'Symbols & Frames' | 'Glitch & Fun';
  preview: (text: string) => string;
}

// Map helper for simple 1-to-1 replacements
function transformText(text: string, map: Record<string, string>): string {
  return text
    .split('')
    .map((char) => map[char] || char)
    .join('');
}

// Combining diacritics helper (e.g. strikethrough, underline)
function applyCombining(text: string, combiningChar: string): string {
  return text
    .split('')
    .map((char) => (char === ' ' || char === '\n' ? char : `${char}${combiningChar}`))
    .join('');
}

// Small Caps Alphabet Map
const SMALL_CAPS_MAP: Record<string, string> = {
  a: 'ᴀ', b: 'ʙ', c: 'ᴄ', d: 'ᴅ', e: 'ᴇ', f: 'ғ', g: 'ɢ', h: 'ʜ', i: 'ɪ',
  j: 'ᴊ', k: 'ᴋ', l: 'ʟ', m: 'ᴍ', n: 'ɴ', o: 'ᴏ', p: 'ᴘ', q: 'ǫ', r: 'ʀ',
  s: 'ꜱ', t: 'ᴛ', u: 'ᴜ', v: 'ᴠ', w: 'ᴡ', x: 'x', y: 'ʏ', z: 'ᴢ',
  A: 'ᴀ', B: 'ʙ', C: 'ᴄ', D: 'ᴅ', E: 'ᴇ', F: 'ғ', G: 'ɢ', H: 'ʜ', I: 'ɪ',
  J: 'ᴊ', K: 'ᴋ', L: 'ʟ', M: 'ᴍ', N: 'ɴ', O: 'ᴏ', P: 'ᴘ', Q: 'ǫ', R: 'ʀ',
  S: 'ꜱ', T: 'ᴛ', U: 'ᴜ', V: 'ᴠ', W: 'ᴡ', X: 'x', Y: 'ʏ', Z: 'ᴢ'
};

// Upside Down Map
const UPSIDE_DOWN_MAP: Record<string, string> = {
  a: 'ɐ', b: 'q', c: 'ɔ', d: 'p', e: 'ǝ', f: 'ɟ', g: 'ƃ', h: 'ɥ', i: 'ᴉ',
  j: 'ɾ', k: 'ʞ', l: 'l', m: 'ɯ', n: 'u', o: 'o', p: 'd', q: 'b', r: 'ɹ',
  s: 's', t: 'ʇ', u: 'n', v: 'ʌ', w: 'ʍ', x: 'x', y: 'ʎ', z: 'z',
  A: '∀', B: '𐐒', C: 'Ɔ', D: 'ᗡ', E: 'Ǝ', F: 'Ⅎ', G: 'פ', H: 'H', I: 'I',
  J: 'ſ', K: 'ʞ', L: '˥', M: 'W', N: 'N', O: 'O', P: 'Ԁ', Q: 'Ό', R: 'ᴚ',
  S: 'S', T: '⊥', U: '∩', V: 'Λ', W: 'M', X: 'X', Y: '⅄', Z: 'Z',
  '1': '⇂', '2': 'ᄅ', '3': 'Ɛ', '4': 'ㄣ', '5': 'ϛ', '6': '9', '7': 'ㄥ',
  '8': '8', '9': '6', '0': '0', '.': '˙', ',': "'", '!': '¡', '?': '¿'
};

// Mathematical Alphanumeric offsets helper
function mathAlphanumeric(text: string, upperStart: number, lowerStart: number, digitStart?: number): string {
  let result = '';
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code >= 65 && code <= 90) {
      result += String.fromCodePoint(upperStart + (code - 65));
    } else if (code >= 97 && code <= 122) {
      result += String.fromCodePoint(lowerStart + (code - 97));
    } else if (digitStart !== undefined && code >= 48 && code <= 57) {
      result += String.fromCodePoint(digitStart + (code - 48));
    } else {
      result += text[i];
    }
  }
  return result;
}

// Fraktur / Gothic Map (with Unicode BMP exceptions)
const FRAKTUR_EXCEPTIONS: Record<string, string> = {
  C: 'ℭ', H: 'ℌ', I: 'ℑ', R: 'ℜ', Z: 'ℨ'
};
function toFraktur(text: string, bold: boolean = false): string {
  if (bold) {
    return mathAlphanumeric(text, 0x1d56c, 0x1d586);
  }
  let result = '';
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (FRAKTUR_EXCEPTIONS[char]) {
      result += FRAKTUR_EXCEPTIONS[char];
    } else {
      const code = text.charCodeAt(i);
      if (code >= 65 && code <= 90) {
        result += String.fromCodePoint(0x1d504 + (code - 65));
      } else if (code >= 97 && code <= 122) {
        result += String.fromCodePoint(0x1d51e + (code - 97));
      } else {
        result += char;
      }
    }
  }
  return result;
}

// Script / Cursive Map (with Unicode BMP exceptions)
const SCRIPT_EXCEPTIONS: Record<string, string> = {
  B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ',
  e: 'ℯ', g: 'ℊ', o: 'ℴ'
};
function toScript(text: string, bold: boolean = false): string {
  if (bold) {
    return mathAlphanumeric(text, 0x1d4d0, 0x1d4ea);
  }
  let result = '';
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (SCRIPT_EXCEPTIONS[char]) {
      result += SCRIPT_EXCEPTIONS[char];
    } else {
      const code = text.charCodeAt(i);
      if (code >= 65 && code <= 90) {
        result += String.fromCodePoint(0x1d49c + (code - 65));
      } else if (code >= 97 && code <= 122) {
        result += String.fromCodePoint(0x1d4b6 + (code - 97));
      } else {
        result += char;
      }
    }
  }
  return result;
}

// Double-struck / Blackboard bold
const DOUBLE_STRUCK_EXCEPTIONS: Record<string, string> = {
  C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ'
};
function toDoubleStruck(text: string): string {
  let result = '';
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (DOUBLE_STRUCK_EXCEPTIONS[char]) {
      result += DOUBLE_STRUCK_EXCEPTIONS[char];
    } else {
      const code = text.charCodeAt(i);
      if (code >= 65 && code <= 90) {
        result += String.fromCodePoint(0x1d538 + (code - 65));
      } else if (code >= 97 && code <= 122) {
        result += String.fromCodePoint(0x1d552 + (code - 97));
      } else if (code >= 48 && code <= 57) {
        result += String.fromCodePoint(0x1d7d8 + (code - 48));
      } else {
        result += char;
      }
    }
  }
  return result;
}

// Circled / Bubble
function toCircled(text: string, dark: boolean = false): string {
  let result = '';
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (!dark) {
      if (code >= 65 && code <= 90) result += String.fromCodePoint(0x24b6 + (code - 65));
      else if (code >= 97 && code <= 122) result += String.fromCodePoint(0x24d0 + (code - 97));
      else if (code >= 49 && code <= 57) result += String.fromCodePoint(0x2460 + (code - 49));
      else if (code === 48) result += '⓪';
      else result += text[i];
    } else {
      if (code >= 65 && code <= 90) result += String.fromCodePoint(0x1f150 + (code - 65));
      else if (code >= 97 && code <= 122) result += String.fromCodePoint(0x1f150 + (code - 97));
      else if (code >= 49 && code <= 57) result += String.fromCodePoint(0x2776 + (code - 49));
      else if (code === 48) result += '⓿';
      else result += text[i];
    }
  }
  return result;
}

// Squared
function toSquared(text: string, dark: boolean = false): string {
  let result = '';
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (!dark) {
      if (code >= 65 && code <= 90) result += String.fromCodePoint(0x1f130 + (code - 65));
      else if (code >= 97 && code <= 122) result += String.fromCodePoint(0x1f130 + (code - 97));
      else result += text[i];
    } else {
      if (code >= 65 && code <= 90) result += String.fromCodePoint(0x1f170 + (code - 65));
      else if (code >= 97 && code <= 122) result += String.fromCodePoint(0x1f170 + (code - 97));
      else result += text[i];
    }
  }
  return result;
}

// Zalgo / Glitch Text Generator
const ZALGO_UP = ['\u030d', '\u030e', '\u0304', '\u0305', '\u033f', '\u0311', '\u0306', '\u0310', '\u0352', '\u0357', '\u0351', '\u0307', '\u0308', '\u030a', '\u0342', '\u0343', '\u0344', '\u034a', '\u034b', '\u034c', '\u0303', '\u0302', '\u030c', '\u0350', '\u0300', '\u0301', '\u030b', '\u030f', '\u0312', '\u0313', '\u0314', '\u033d', '\u0309', '\u0363', '\u0364', '\u0365', '\u0366', '\u0367', '\u0368', '\u0369', '\u036a', '\u036b', '\u036c', '\u036d', '\u036e', '\u036f', '\u033e', '\u035b', '\u0346', '\u031a'];
const ZALGO_MID = ['\u0315', '\u031b', '\u0340', '\u0341', '\u0358', '\u0321', '\u0322', '\u0327', '\u0328', '\u0334', '\u0335', '\u0336', '\u034f', '\u035c', '\u035d', '\u035e', '\u035f', '\u0360', '\u0362', '\u0338', '\u0337', '\u0361', '\u0489'];
const ZALGO_DOWN = ['\u0316', '\u0317', '\u0318', '\u0319', '\u031c', '\u031d', '\u031e', '\u031f', '\u0320', '\u0324', '\u0325', '\u0326', '\u0329', '\u032a', '\u032b', '\u032c', '\u032d', '\u032e', '\u032f', '\u0330', '\u0331', '\u0332', '\u0333', '\u0339', '\u033a', '\u033b', '\u033c', '\u0345', '\u0347', '\u0348', '\u0349', '\u034d', '\u034e', '\u0353', '\u0354', '\u0355', '\u0356', '\u0359', '\u035a', '\u0323'];

export function generateZalgo(text: string, intensity: number = 3): string {
  let result = '';
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === ' ' || c === '\n') {
      result += c;
      continue;
    }
    result += c;
    for (let u = 0; u < intensity; u++) {
      result += ZALGO_UP[Math.floor(Math.random() * ZALGO_UP.length)];
    }
    for (let m = 0; m < Math.floor(intensity / 2); m++) {
      result += ZALGO_MID[Math.floor(Math.random() * ZALGO_MID.length)];
    }
    for (let d = 0; d < intensity; d++) {
      result += ZALGO_DOWN[Math.floor(Math.random() * ZALGO_DOWN.length)];
    }
  }
  return result;
}

// Additional Unicode Alphabet Maps for 80+ Copy-Paste Styles
const SUPERSCRIPT_MAP: Record<string, string> = {
  a: 'ᵃ', b: 'ᵇ', c: 'ᶜ', d: 'ᵈ', e: 'ᵉ', f: 'ᶠ', g: 'ᵍ', h: 'ʰ', i: 'ⁱ',
  j: 'ʲ', k: 'ᵏ', l: 'ˡ', m: 'ᵐ', n: 'ⁿ', o: 'ᵒ', p: 'ᵖ', q: 'ᑫ', r: 'ʳ',
  s: 'ˢ', t: 'ᵗ', u: 'ᵘ', v: 'ᵛ', w: 'ʷ', x: 'ˣ', y: 'ʸ', z: 'ᶻ',
  A: 'ᴬ', B: 'ᴮ', C: 'ᶜ', D: 'ᴰ', E: 'ᴱ', F: 'ᶠ', G: 'ᴳ', H: 'ᴴ', I: 'ᴵ',
  J: 'ᴶ', K: 'ᴷ', L: 'ᴸ', M: 'ᴹ', N: 'ᴺ', O: 'ᴼ', P: 'ᴾ', Q: 'ᑫ', R: 'ᴿ',
  S: 'ˢ', T: 'ᵀ', U: 'ᵁ', V: 'ⱽ', W: 'ᵂ', X: 'ˣ', Y: 'ʸ', Z: 'ᶻ',
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'
};

const FAUX_CYRILLIC_MAP: Record<string, string> = {
  a: 'а', b: 'ъ', c: 'с', d: 'ԁ', e: 'є', f: 'ғ', g: 'g', h: 'н', i: 'ї',
  j: 'ј', k: 'к', l: 'l', m: 'м', n: 'и', o: 'о', p: 'р', q: 'q', r: 'я',
  s: 'ѕ', t: 'т', u: 'ц', v: 'ѵ', w: 'ш', x: 'х', y: 'у', z: 'z',
  A: 'Д', B: 'Б', C: 'С', D: 'Ԁ', E: 'Є', F: 'Ғ', G: 'G', H: 'Н', I: 'Ї',
  J: 'Ј', K: 'К', L: 'L', M: 'М', N: 'И', O: 'О', P: 'Р', Q: 'Q', R: 'Я',
  S: 'Ѕ', T: 'Т', U: 'Ц', V: 'Ѵ', W: 'Ш', X: 'Х', Y: 'У', Z: 'Z'
};

const FAUX_GREEK_MAP: Record<string, string> = {
  a: 'α', b: 'β', c: 'ς', d: 'δ', e: 'ε', f: 'ƒ', g: 'ɡ', h: 'η', i: 'ι',
  j: 'ʝ', k: 'κ', l: 'λ', m: 'м', n: 'η', o: 'σ', p: 'ρ', q: 'φ', r: 'я',
  s: 'ѕ', t: 'τ', u: 'υ', v: 'ν', w: 'ω', x: 'χ', y: 'γ', z: 'ζ',
  A: 'Δ', B: 'Β', C: 'Ϲ', D: 'Đ', E: 'Σ', F: 'Ғ', G: 'Γ', H: 'Η', I: 'Ι',
  J: 'Ј', K: 'Κ', L: 'Λ', M: 'Μ', N: 'Ν', O: 'Θ', P: 'Ρ', Q: 'Φ', R: 'Я',
  S: 'Ѕ', T: 'Τ', U: 'Υ', V: 'Ѵ', W: 'Ω', X: 'Χ', Y: 'Ψ', Z: 'Ζ'
};

const RUNIC_MAP: Record<string, string> = {
  a: 'ᚨ', b: 'ᛒ', c: 'ᚲ', d: 'ᛞ', e: 'ᛖ', f: 'ᚠ', g: 'ᚷ', h: 'ᚺ', i: 'ᛁ',
  j: 'ᛃ', k: 'ᚲ', l: 'ᛚ', m: 'ᛗ', n: 'ᚾ', o: 'ᛟ', p: 'ᛈ', q: 'ᛩ', r: 'ᚱ',
  s: 'ᛊ', t: 'ᛏ', u: 'ᚢ', v: 'ᚡ', w: 'ᚹ', x: 'ᛪ', y: 'ᛇ', z: 'ᛉ',
  A: 'ᚨ', B: 'ᛒ', C: 'ᚲ', D: 'ᛞ', E: 'ᛖ', F: 'ᚠ', G: 'ᚷ', H: 'ᚺ', I: 'ᛁ',
  J: 'ᛃ', K: 'ᚲ', L: 'ᛚ', M: 'ᛗ', N: 'ᚾ', O: 'ᛟ', P: 'ᛈ', Q: 'ᛩ', R: 'ᚱ',
  S: 'ᛊ', T: 'ᛏ', U: 'ᚢ', V: 'ᚡ', W: 'ᚹ', X: 'ᛪ', Y: 'ᛇ', Z: 'ᛉ'
};

const ASIAN_AESTHETIC_MAP: Record<string, string> = {
  a: '卂', b: '乃', c: '匚', d: 'ᗪ', e: '乇', f: '千', g: 'Ꮆ', h: '卄', i: '丨',
  j: 'ﾌ', k: 'Ҝ', l: 'ㄥ', m: '爪', n: '几', o: 'ㄖ', p: '卩', q: 'Ɋ', r: '尺',
  s: '丂', t: 'ㄒ', u: 'ㄩ', v: 'ᐯ', w: '山', x: '乂', y: 'ㄚ', z: '乙',
  A: '卂', B: '乃', C: '匚', D: 'ᗪ', E: '乇', F: '千', G: 'Ꮆ', H: '卄', I: '丨',
  J: 'ﾌ', K: 'Ҝ', L: 'ㄥ', M: '爪', N: '几', O: 'ㄖ', P: '卩', Q: 'Ɋ', R: '尺',
  S: '丂', T: 'ㄒ', U: 'ㄩ', V: 'ᐯ', W: '山', X: '乂', Y: 'ㄚ', Z: '乙'
};

const CURRENCY_MAP: Record<string, string> = {
  a: '₳', b: '฿', c: '₵', d: 'Đ', e: 'Ɇ', f: '₣', g: '₲', h: 'Ⱨ', i: 'ł',
  j: 'J', k: '₭', l: 'Ⱡ', m: '₥', n: '₦', o: 'Ø', p: '₱', q: 'Q', r: 'Ɽ',
  s: '₴', t: '₮', u: 'Ʉ', v: 'V', w: '₩', x: 'Ӿ', y: 'Ɏ', z: 'Ⱬ',
  A: '₳', B: '฿', C: '₵', D: 'Đ', E: 'Ɇ', F: '₣', G: '₲', H: 'Ⱨ', I: 'ł',
  J: 'J', K: '₭', L: 'Ⱡ', M: '₥', N: '₦', O: 'Ø', P: '₱', Q: 'Q', R: 'Ɽ',
  S: '₴', T: '₮', U: 'Ʉ', V: 'V', W: '₩', X: 'Ӿ', Y: 'Ɏ', Z: 'Ⱬ'
};

const LEET_MAP: Record<string, string> = {
  a: '4', b: '8', c: '(', d: 'd', e: '3', f: 'f', g: '9', h: '#', i: '1',
  j: 'j', k: 'k', l: '1', m: 'm', n: 'n', o: '0', p: 'p', q: 'q', r: 'r',
  s: '5', t: '7', u: 'u', v: 'v', w: 'w', x: 'x', y: 'y', z: '2',
  A: '4', B: '8', C: '(', D: 'D', E: '3', F: 'F', G: '6', H: '#', I: '1',
  J: 'J', K: 'K', L: '1', M: 'M', N: 'N', O: '0', P: 'P', Q: 'Q', R: 'R',
  S: '5', T: '7', U: 'U', V: 'V', W: 'W', X: 'X', Y: 'Y', Z: '2'
};

function toParenthesized(text: string): string {
  let result = '';
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i);
    if (code >= 97 && code <= 122) result += String.fromCodePoint(0x249c + (code - 97));
    else if (code >= 65 && code <= 90) result += String.fromCodePoint(0x1f110 + (code - 65));
    else if (code >= 49 && code <= 57) result += String.fromCodePoint(0x2474 + (code - 49));
    else result += text[i];
  }
  return result;
}

function toRegionalEmoji(text: string): string {
  let result = '';
  for (let i = 0; i < text.length; i++) {
    const code = text.toUpperCase().charCodeAt(i);
    if (code >= 65 && code <= 90) {
      result += String.fromCodePoint(0x1f1e6 + (code - 65)) + ' ';
    } else {
      result += text[i];
    }
  }
  return result.trim();
}

function toAlternatingCaps(text: string): string {
  return text
    .split('')
    .map((c, idx) => (idx % 2 === 0 ? c.toUpperCase() : c.toLowerCase()))
    .join('');
}

// Full library of 80+ Fancy Copy-Paste Styles
export const UNICODE_STYLES: UnicodeStyleItem[] = [
  // Gothic & Fraktur
  {
    id: 'fraktur-bold',
    name: 'Bold Fraktur / Gothic',
    category: 'Gothic & Fraktur',
    preview: (t) => toFraktur(t, true)
  },
  {
    id: 'fraktur-classic',
    name: 'Classic Medieval Fraktur',
    category: 'Gothic & Fraktur',
    preview: (t) => toFraktur(t, false)
  },

  // Script & Cursive
  {
    id: 'script-bold',
    name: 'Bold Cursive Script',
    category: 'Script & Cursive',
    preview: (t) => toScript(t, true)
  },
  {
    id: 'script-light',
    name: 'Calligraphy Handwriting',
    category: 'Script & Cursive',
    preview: (t) => toScript(t, false)
  },

  // Fancy & Bold
  {
    id: 'sans-bold',
    name: 'Modern Sans Bold',
    category: 'Fancy & Bold',
    preview: (t) => mathAlphanumeric(t, 0x1d5d4, 0x1d5ee, 0x1d7ec)
  },
  {
    id: 'sans-bold-italic',
    name: 'Sans Bold Italic',
    category: 'Fancy & Bold',
    preview: (t) => mathAlphanumeric(t, 0x1d63c, 0x1d656)
  },
  {
    id: 'serif-bold',
    name: 'Serif Heavy Bold',
    category: 'Fancy & Bold',
    preview: (t) => mathAlphanumeric(t, 0x1d400, 0x1d41a, 0x1d7ce)
  },
  {
    id: 'serif-italic',
    name: 'Editorial Serif Italic',
    category: 'Fancy & Bold',
    preview: (t) => mathAlphanumeric(t, 0x1d434, 0x1d44e)
  },
  {
    id: 'double-struck',
    name: 'Double-Struck / Blackboard',
    category: 'Fancy & Bold',
    preview: (t) => toDoubleStruck(t)
  },
  {
    id: 'small-caps',
    name: 'Small Capital Letters',
    category: 'Fancy & Bold',
    preview: (t) => transformText(t, SMALL_CAPS_MAP)
  },

  // Modern & Tech
  {
    id: 'monospace',
    name: 'Code Monospace / Terminal',
    category: 'Modern & Tech',
    preview: (t) => mathAlphanumeric(t, 0x1d670, 0x1d68a, 0x1d7f6)
  },
  {
    id: 'vaporwave',
    name: 'Vaporwave / Fullwidth',
    category: 'Modern & Tech',
    preview: (t) =>
      t
        .split('')
        .map((c) => {
          const code = c.charCodeAt(0);
          if (code >= 33 && code <= 126) return String.fromCharCode(code + 65248);
          if (c === ' ') return '　';
          return c;
        })
        .join('')
  },
  {
    id: 'bubbles-light',
    name: 'Circled Bubble Outline',
    category: 'Modern & Tech',
    preview: (t) => toCircled(t, false)
  },
  {
    id: 'bubbles-dark',
    name: 'Circled Inverted Black',
    category: 'Modern & Tech',
    preview: (t) => toCircled(t, true)
  },
  {
    id: 'squared-outline',
    name: 'Squared Box Letters',
    category: 'Modern & Tech',
    preview: (t) => toSquared(t, false)
  },
  {
    id: 'squared-filled',
    name: 'Squared Black Badges',
    category: 'Modern & Tech',
    preview: (t) => toSquared(t, true)
  },
  {
    id: 'strikethrough',
    name: 'Strike Through Crossed',
    category: 'Modern & Tech',
    preview: (t) => applyCombining(t, '\u0336')
  },
  {
    id: 'double-underline',
    name: 'Double Underlined',
    category: 'Modern & Tech',
    preview: (t) => applyCombining(t, '\u0333')
  },
  {
    id: 'wavy-underline',
    name: 'Wavy Underline',
    category: 'Modern & Tech',
    preview: (t) => applyCombining(t, '\u0330')
  },
  {
    id: 'slashed',
    name: 'Cyber Slash Crossed',
    category: 'Modern & Tech',
    preview: (t) => applyCombining(t, '\u0338')
  },

  // Glitch & Fun
  {
    id: 'upside-down',
    name: 'Upside Down / Inverted',
    category: 'Glitch & Fun',
    preview: (t) =>
      t
        .split('')
        .reverse()
        .map((c) => UPSIDE_DOWN_MAP[c] || c)
        .join('')
  },
  {
    id: 'glitch-zalgo',
    name: 'Glitch / Zalgo Corrupted',
    category: 'Glitch & Fun',
    preview: (t) => generateZalgo(t, 2)
  },
  {
    id: 'spaced-aesthetic',
    name: 'W i d e   A e s t h e t i c',
    category: 'Glitch & Fun',
    preview: (t) => t.split('').join(' ')
  },

  // Symbols & Frames (Decorated copy-paste text for bios and titles)
  {
    id: 'cyber-sigil',
    name: 'Cyber Hex Sigil',
    category: 'Symbols & Frames',
    preview: (t) => `⌬ ⚡ ${t} ⚡ ⌬`
  },
  {
    id: 'japanese-kanji-frame',
    name: 'Japanese Blade & Dragon',
    category: 'Symbols & Frames',
    preview: (t) => `【 刀 • ${t} • 龍 】`
  },
  {
    id: 'stars-aesthetic',
    name: 'Sparkle Constellation',
    category: 'Symbols & Frames',
    preview: (t) => `« ✦ ${t} ✦ »`
  },
  {
    id: 'royal-wings',
    name: 'Royal Crown Wings',
    category: 'Symbols & Frames',
    preview: (t) => `꧁༺ ${t} ༻꧂`
  },
  {
    id: 'audio-equalizer',
    name: 'Audio Wave Equalizer',
    category: 'Symbols & Frames',
    preview: (t) => `ıllıllı ${t} ıllıllı`
  },
  {
    id: 'shooting-star',
    name: 'Shooting Star Flare',
    category: 'Symbols & Frames',
    preview: (t) => `★彡 ${t} 彡★`
  },
  {
    id: 'retro-block-shade',
    name: 'Retro 8-Bit Matrix Shade',
    category: 'Symbols & Frames',
    preview: (t) => `░▒▓█ ${t} █▓▒░`
  },
  {
    id: 'japanese-corner-brackets',
    name: 'Japanese Corner Brackets',
    category: 'Symbols & Frames',
    preview: (t) => `『 ${t} 』`
  },
  {
    id: 'cyber-diamond-brackets',
    name: 'Cyber Diamond Insignia',
    category: 'Symbols & Frames',
    preview: (t) => `◆ ${t} ◆`
  },
  {
    id: 'box-double-banner',
    name: 'Double Box Border Banner',
    category: 'Symbols & Frames',
    preview: (t) => `╔═ ${t} ═╗`
  },
  {
    id: 'sparkle-dream',
    name: 'Celestial Sparkle Fairy',
    category: 'Symbols & Frames',
    preview: (t) => `✧･ﾟ: *✧･ﾟ:* ${t} *:･ﾟ✧*:･ﾟ✧`
  },
  // Extended Gothic, Script, Fancy, Tech, Glitch & Gaming Styles
  {
    id: 'fraktur-royal-wings',
    name: 'Gothic Royal Wings',
    category: 'Gothic & Fraktur',
    preview: (t) => `꧁༺ ${toFraktur(t, true)} ༻꧂`
  },
  {
    id: 'fraktur-cross-dark',
    name: 'Dark Gothic Cross',
    category: 'Gothic & Fraktur',
    preview: (t) => `† ${toFraktur(t, true)} †`
  },
  {
    id: 'fraktur-skull-clan',
    name: 'Gothic Esports Skull',
    category: 'Gothic & Fraktur',
    preview: (t) => `☠︎ ${toFraktur(t, true)} ☠︎`
  },
  {
    id: 'runic-nordic',
    name: 'Nordic Elder Runes',
    category: 'Gothic & Fraktur',
    preview: (t) => transformText(t, RUNIC_MAP)
  },
  {
    id: 'script-celestial',
    name: 'Celestial Cursive Sparkles',
    category: 'Script & Cursive',
    preview: (t) => `✧･ﾟ ${toScript(t, true)} ･ﾟ✧`
  },
  {
    id: 'script-moon-crescent',
    name: 'Lunar Crescent Calligraphy',
    category: 'Script & Cursive',
    preview: (t) => `☾⋆⁺₊⋆ ${toScript(t, true)} ⋆⁺₊⋆☽`
  },
  {
    id: 'script-hearts',
    name: 'Soft Aesthetic Hearts',
    category: 'Script & Cursive',
    preview: (t) => `♡₊˚ ${toScript(t, false)} ˚₊♡`
  },
  {
    id: 'serif-bold-italic',
    name: 'Serif Bold Italic Luxury',
    category: 'Fancy & Bold',
    preview: (t) => mathAlphanumeric(t, 0x1d468, 0x1d482)
  },
  {
    id: 'sans-clean',
    name: 'Minimalist Sans Clean',
    category: 'Fancy & Bold',
    preview: (t) => mathAlphanumeric(t, 0x1d5a0, 0x1d5ba, 0x1d7e2)
  },
  {
    id: 'sans-italic',
    name: 'Sleek Sans Italic',
    category: 'Fancy & Bold',
    preview: (t) => mathAlphanumeric(t, 0x1d608, 0x1d622)
  },
  {
    id: 'superscript-tiny',
    name: 'Tiny Superscript',
    category: 'Fancy & Bold',
    preview: (t) => transformText(t, SUPERSCRIPT_MAP)
  },
  {
    id: 'small-caps-crown',
    name: 'Royal Crown Small Caps',
    category: 'Fancy & Bold',
    preview: (t) => `♛ ${transformText(t, SMALL_CAPS_MAP)} ♛`
  },
  {
    id: 'double-struck-star',
    name: 'Shooting Star Double-Struck',
    category: 'Fancy & Bold',
    preview: (t) => `★彡 ${toDoubleStruck(t)} 彡★`
  },
  {
    id: 'parenthesized',
    name: 'Parenthesized Enclosed',
    category: 'Modern & Tech',
    preview: (t) => toParenthesized(t)
  },
  {
    id: 'cyber-currency',
    name: 'Cyber Currency Matrix',
    category: 'Modern & Tech',
    preview: (t) => transformText(t, CURRENCY_MAP)
  },
  {
    id: 'faux-cyrillic',
    name: 'Techno Faux Cyrillic',
    category: 'Modern & Tech',
    preview: (t) => transformText(t, FAUX_CYRILLIC_MAP)
  },
  {
    id: 'faux-greek',
    name: 'Neon Greek Alpha',
    category: 'Modern & Tech',
    preview: (t) => transformText(t, FAUX_GREEK_MAP)
  },
  {
    id: 'asian-anime',
    name: 'Anime Katakana Style',
    category: 'Modern & Tech',
    preview: (t) => transformText(t, ASIAN_AESTHETIC_MAP)
  },
  {
    id: 'hacker-leet',
    name: 'Hacker 1337 Speak',
    category: 'Modern & Tech',
    preview: (t) => transformText(t, LEET_MAP)
  },
  {
    id: 'emoji-blocks',
    name: 'Blue Emoji Block Letters',
    category: 'Modern & Tech',
    preview: (t) => toRegionalEmoji(t)
  },
  {
    id: 'overline-bar',
    name: 'Clean Overline Bar',
    category: 'Modern & Tech',
    preview: (t) => applyCombining(t, '\u0305')
  },
  {
    id: 'double-overline',
    name: 'Double Overline Tech',
    category: 'Modern & Tech',
    preview: (t) => applyCombining(t, '\u033f')
  },
  {
    id: 'single-underline',
    name: 'Minimalist Underline',
    category: 'Modern & Tech',
    preview: (t) => applyCombining(t, '\u0332')
  },
  {
    id: 'x-crossed-below',
    name: 'X-Marked Tactical',
    category: 'Modern & Tech',
    preview: (t) => applyCombining(t, '\u0353')
  },
  {
    id: 'lightning-diacritic',
    name: 'Electric Zigzag Accent',
    category: 'Modern & Tech',
    preview: (t) => applyCombining(t, '\u035b')
  },
  {
    id: 'bracket-chars',
    name: 'Per-Letter [Brackets]',
    category: 'Modern & Tech',
    preview: (t) => t.split('').map((c) => (c === ' ' ? ' ' : `[${c}]`)).join('')
  },
  {
    id: 'diamond-chars',
    name: 'Diamond Split Letters',
    category: 'Modern & Tech',
    preview: (t) => `◈${t.split('').join('◈')}◈`
  },
  {
    id: 'mirror-reversed',
    name: 'Backwards / Reversed',
    category: 'Glitch & Fun',
    preview: (t) => t.split('').reverse().join('')
  },
  {
    id: 'alternating-caps',
    name: 'aLtErNaTiNg MoCkInG',
    category: 'Glitch & Fun',
    preview: (t) => toAlternatingCaps(t)
  },
  {
    id: 'zalgo-extreme',
    name: 'Extreme Demon Zalgo',
    category: 'Glitch & Fun',
    preview: (t) => generateZalgo(t, 5)
  },
  {
    id: 'sparkle-dotted',
    name: 'Sparkle Dotted Above',
    category: 'Glitch & Fun',
    preview: (t) => applyCombining(t, '\u0308')
  },
  {
    id: 'star-per-char',
    name: 'Star Spaced Letters',
    category: 'Glitch & Fun',
    preview: (t) => `★${t.split('').join('★')}★`
  },
  {
    id: 'gaming-sniper',
    name: 'Esports Sniper Rifle Tag',
    category: 'Symbols & Frames',
    preview: (t) => `▄︻デ══━一 ${mathAlphanumeric(t, 0x1d5d4, 0x1d5ee, 0x1d7ec)}`
  },
  {
    id: 'gaming-katana',
    name: 'Tactical Rifle Tag',
    category: 'Symbols & Frames',
    preview: (t) => `╾━╤デ╦︻ ${transformText(t, SMALL_CAPS_MAP)}`
  },
  {
    id: 'cyber-bolt-bold',
    name: 'High Voltage Cyber Bold',
    category: 'Symbols & Frames',
    preview: (t) => `【⚡ ${mathAlphanumeric(t, 0x1d5d4, 0x1d5ee, 0x1d7ec)} ⚡】`
  },
  {
    id: 'sakura-japan',
    name: 'Sakura Blossom Frame',
    category: 'Symbols & Frames',
    preview: (t) => `🌸 『 ${transformText(t, SMALL_CAPS_MAP)} 』 🌸`
  },
  {
    id: 'ornate-luxury-frame',
    name: 'Ornate Luxury Banner',
    category: 'Symbols & Frames',
    preview: (t) => `╔═══❖•ೋ° ${t} °ೋ•❖═══╗`
  },
  {
    id: 'neon-arrows-frame',
    name: 'Neon Arrow Pointers',
    category: 'Symbols & Frames',
    preview: (t) => `»——► ${mathAlphanumeric(t, 0x1d5d4, 0x1d5ee, 0x1d7ec)} ◄——«`
  },
  {
    id: 'cyber-terminal-tag',
    name: 'Cyber Terminal Bio Tag',
    category: 'Symbols & Frames',
    preview: (t) => `// [ ${transformText(t, SMALL_CAPS_MAP)} ] :: ★`
  },
  {
    id: 'flame-blaze-tag',
    name: 'Blazing Fire Title',
    category: 'Symbols & Frames',
    preview: (t) => `🔥 ${mathAlphanumeric(t, 0x1d5d4, 0x1d5ee, 0x1d7ec)} 🔥`
  },
  {
    id: 'music-equalizer-pro',
    name: 'DJ Music Wave Banner',
    category: 'Symbols & Frames',
    preview: (t) => `♫♪.ılılıll ${t} llılılı.♪♫`
  }
];
