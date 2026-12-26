import {build} from 'esbuild';import fs from 'node:fs';
const r=await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'iife',write:false});
const font=(pkg,file,name,w)=>`@font-face{font-family:"${name}";font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/${pkg}/files/${file}`).toString('base64')}) format("woff2")}`;
const fonts=font('kalam','kalam-latin-400-normal.woff2','Kalam',400)+font('mountains-of-christmas','mountains-of-christmas-latin-700-normal.woff2','Mountains of Christmas',700);
fs.mkdirSync('dist/photos',{recursive:true});
fs.writeFileSync('dist/index.html',fs.readFileSync('src/index.html','utf8').replace('/*FONTS*/',()=>fonts).replace('/*APP*/',()=>r.outputFiles[0].text.replace(/<\/script/g,'<\\/script')));
fs.copyFileSync('photos.js','dist/photos.js');fs.cpSync('photos','dist/photos',{recursive:true});
console.log('built',(fs.statSync('dist/index.html').size/1024|0)+' KB');
