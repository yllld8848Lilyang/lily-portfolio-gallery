// Run node opening/pack.cjs to build the standalone local preview.
const fs = require('node:fs/promises');
const path = require('node:path');
const read = (name, encoding = 'utf8') => fs.readFile(path.resolve(__dirname, name), encoding);
async function pack() {
  const [doc, css, js, data, english, photos, processData, editorial] = await Promise.all([
    read('index.html'), read('style.css'), read('main.js'), read('../前期参考/素材核对/data.js'), read('english.js'), read('photos.js'), read('process.js'), read('editorial.js')
  ]);
  const files = [...new Set([...(photos+"\n"+js+"\n"+processData+"\n"+editorial).matchAll(/['"]([\w-]+\.(?:jpg|png))['"]/g)].map(m => m[1]))];
  const images = Object.fromEntries(await Promise.all(files.map(async file => {
    const type = file.endsWith('.png')?'png':'jpeg';
    const dir = 'art/';
    return [file, 'data:image/'+type+';base64,' + await read(dir+file, 'base64')];
  })));
  const plates=(await fs.readdir(path.join(__dirname,'art/plates'))).filter(file=>file.endsWith('.webp'));
  for (const file of plates) images['plates/'+file]='data:image/webp;base64,'+await read('art/plates/'+file,'base64');
  const movieNames=[...new Set([...js.matchAll(/\[['"]([a-z0-9-]+)['"],['"][a-z0-9-]+\.(?:png|jpg)['"]/gi)].map(m=>m[1]))];
  const filesOnDisk=await fs.readdir(path.resolve(__dirname,'art/video'));
  const videos=Object.fromEntries(await Promise.all(movieNames.filter(name=>filesOnDisk.includes(name+'.mp4')).map(async name=>[name,'data:video/mp4;base64,'+await read('art/video/'+name+'.mp4','base64')])));
  const cvs = Object.fromEntries(await Promise.all(['Yang-Li-CV-CN.pdf','Li_Yang_CV_UK_Marketing.pdf'].flatMap(file=>[file,file.replace('.pdf','.webp')]).map(async name=>[name,'data:'+(name.endsWith('.webp')?'image/webp':'application/pdf')+';base64,'+await read('cv/'+name,'base64')])));
  const guideFiles=(await fs.readdir(path.join(__dirname,'art/guide'))).filter(file=>file.endsWith('.webp'));
  const guide=Object.fromEntries(await Promise.all(guideFiles.map(async file=>[file.slice(0,-5),'data:image/webp;base64,'+await read('art/guide/'+file,'base64')])));
  const script = [data, english, photos, processData, editorial.replace('const guideAssets={};',()=> 'const guideAssets='+JSON.stringify(guide)+';').replace('const cvFiles={};',()=> 'const cvFiles='+JSON.stringify(cvs)+';'), js.replace('const images = {};', () => 'const images = ' + JSON.stringify(images) + ';').replace('let sourceVideo={};',()=> 'let sourceVideo = ' + JSON.stringify(videos) + ';')].join('\n');
  const tags = ['../前期参考/素材核对/data.js','english.js','photos.js','process.js','editorial.js','main.js']
    .map(src => '<script src="' + src + '?v=20261229film5"></script>').join('\n');
  if (!doc.includes(tags)) throw new Error('Check script loading order in opening/index.html');
  const zhFace = await read('art/fonts/portfolio-noto-serif-sc.woff2', 'base64');
  const fontCSS = css.replace('art/fonts/portfolio-noto-serif-sc.woff2', 'data:font/woff2;base64,' + zhFace);
  const html = doc.replace('<link rel="stylesheet" href="style.css?v=20261229film5">', () => '<style>' + fontCSS + '</style>')
    .replace(tags, () => '<script>\n' + script + '\n</script>');
  await fs.mkdir(path.resolve(__dirname,'../离线版'),{recursive:true});
  await fs.writeFile(path.resolve(__dirname,'../离线版/Lily · 开场试镜.html'),html);
}
pack().catch(err => { console.error(err); process.exitCode=1; });
