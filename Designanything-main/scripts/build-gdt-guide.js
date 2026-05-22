const fs = require('fs');
const path = require('path');

const sourcePath = process.argv[2] || path.join(process.env.USERPROFILE, 'Downloads', 'gdt_blog.html');
const outPath = path.join(__dirname, '..', 'content', 'blog', 'gdt-guide.html');

const raw = fs.readFileSync(sourcePath, 'utf8');

const styleMatch = raw.match(/<style>([\s\S]*?)<\/style>/);
if (!styleMatch) throw new Error('No <style> block found');
let css = styleMatch[1].trim();

css = css.replace(/\/\*[\s\S]*?\*\//g, '');
css = css.replace(/\/\* NAV \*\/[\s\S]*?\.nav-links a:hover\{[^}]+\}/g, '');
css = css.replace(/\/\* FOOTER \*\/[\s\S]*?footer p\{[^}]+\}/g, '');
css = css.replace(/nav\{[^}]+\}/g, '');
css = css.replace(/\.nav-links\{[^}]+\}/g, '');
css = css.replace(/\.nav-logo[^{]*\{[^}]+\}/g, '');
css = css.replace(/\.nav-links a[^{]*\{[^}]+\}/g, '');
css = css.replace(/footer\{[^}]+\}/g, '');
css = css.replace(/footer p\{[^}]+\}/g, '');

function prefixCss(cssText) {
  const out = [];
  let i = 0;
  const len = cssText.length;
  while (i < len) {
    if (cssText.slice(i).startsWith('@media')) {
      const open = cssText.indexOf('{', i);
      let depth = 1;
      let j = open + 1;
      while (j < len && depth > 0) {
        if (cssText[j] === '{') depth++;
        else if (cssText[j] === '}') depth--;
        j++;
      }
      const mediaHead = cssText.slice(i, open + 1);
      const inner = cssText.slice(open + 1, j - 1);
      out.push(mediaHead + prefixCss(inner) + '}');
      i = j;
      continue;
    }
    const nextBrace = cssText.indexOf('{', i);
    if (nextBrace === -1) break;
    const sel = cssText.slice(i, nextBrace).trim();
    let depth = 1;
    let j = nextBrace + 1;
    while (j < len && depth > 0) {
      if (cssText[j] === '{') depth++;
      else if (cssText[j] === '}') depth--;
      j++;
    }
    const decl = cssText.slice(nextBrace, j);
    if (!sel) {
      i = j;
      continue;
    }
    if (sel.startsWith('@')) {
      out.push(sel + decl);
    } else {
      const prefixed = sel
        .split(',')
        .map((s) => {
          s = s.trim();
          if (!s) return s;
          if (s === 'html' || s === 'body') return '.gdt-article-root';
          if (s.startsWith('.gdt-article-root')) return s;
          return '.gdt-article-root ' + s;
        })
        .filter(Boolean)
        .join(',');
      if (prefixed) out.push(prefixed + decl);
    }
    i = j;
  }
  return out.join('');
}

css = prefixCss(css);

const heroIdx = raw.indexOf('<!-- HERO -->');
const footerIdx = raw.indexOf('<!-- FOOTER -->');
if (heroIdx === -1 || footerIdx === -1) throw new Error('HERO or FOOTER marker missing');

let body = raw.slice(heroIdx, footerIdx).trim();
body = body.replace(/^<!-- HERO -->\s*/, '');

const file = '<style>\n' + css + '\n</style>\n\n<div class="gdt-article-root">\n' + body + '\n</div>\n';

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, file, 'utf8');

const lines = file.split(/\r?\n/).length;
console.log('Written:', outPath);
console.log('Lines:', lines);
