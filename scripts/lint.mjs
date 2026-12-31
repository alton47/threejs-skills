// Static proof: frontmatter parses, links resolve, every THREE.X and addon path exists in the pinned three.
import fs from 'node:fs';
import path from 'node:path';
import YAML from 'yaml';
import * as core from 'three';
import * as gpu from 'three/webgpu';

const errors = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);

for (const dir of fs.readdirSync('skills', { withFileTypes: true }).filter((e) => e.isDirectory())) {
  const file = `skills/${dir.name}/SKILL.md`;
  try {
    const src = fs.readFileSync(file, 'utf8');
    const fm = YAML.parse(src.match(/^---\n([\s\S]*?)\n---/)[1]);
    if (fm.name !== dir.name) errors.push(`${file}: name must equal folder`);
    if (!fm.description || fm.description.length > 1024) errors.push(`${file}: description missing or > 1024`);
    if (src.split('\n').length > 500) errors.push(`${file}: over 500 lines`);
  } catch (e) { errors.push(`${file}: ${e.message}`); }
}

const files = [...walk('skills'), ...walk('examples'), 'README.md'];
for (const file of files) {
  const src = fs.readFileSync(file, 'utf8');
  if (file.endsWith('.md')) {
    for (const [, link] of src.matchAll(/\]\((?!https?:|#|mailto:)([^)\s#]+)/g))
      if (!fs.existsSync(path.join(path.dirname(file), link))) errors.push(`${file}: broken link ${link}`);
  }
  if (file.endsWith('BREAKING.md')) continue; // documents dead APIs on purpose
  const code = file.endsWith('.md') ? (src.match(/```(?:js|jsx|ts|tsx)\n[\s\S]*?```/g) ?? []).join('\n') : src;
  for (const [, name] of code.matchAll(/\bTHREE\.([A-Za-z_]\w*)/g))
    if (!(name in core) && !(name in gpu)) errors.push(`${file}: THREE.${name} does not exist`);
  for (const [, addon] of code.matchAll(/["']three\/(?:addons|examples\/jsm)\/([^"']+)["']/g))
    if (!fs.existsSync(`node_modules/three/examples/jsm/${addon}`)) errors.push(`${file}: missing addon ${addon}`);
}

if (errors.length) { console.error([...new Set(errors)].join('\n')); process.exit(1); }
console.log(`lint ok: ${files.length} files`);
