import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import postcss from 'postcss';
import tailwindcss from 'tailwindcss';
import autoprefixer from 'autoprefixer';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const inputPath = path.join(root, 'global.css');
const outputPath = path.join(root, '..', 'static', 'css', 'output.css');
const configPath = path.join(root, 'tailwind.config.js');

const input = fs.readFileSync(inputPath, 'utf8');
const result = await postcss([
	tailwindcss(configPath),
	autoprefixer
]).process(input, { from: inputPath });

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, result.css);