const fs = require('node:fs');
const path = require('node:path');
const {compile} = require('tailwindcss');
const root = path.join(__dirname,'..');
(async()=>{
const css = fs.readFileSync(path.join(__dirname,'input.css'),'utf8');
const html = fs.readFileSync(path.join(root,'index.html'),'utf8');
const theme = fs.readFileSync(require.resolve('tailwindcss/theme.css'),'utf8');
const compiler = await compile(theme+'\n'+css);
const candidates = [...new Set([...html.matchAll(/class="([^"]+)"/g)].flatMap(m=>m[1].split(/\s+/)))];
fs.writeFileSync(path.join(root,'assets/site.css'),compiler.build(candidates));
})();
