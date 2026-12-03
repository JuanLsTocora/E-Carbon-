import { Jimp } from 'jimp';
import fs from 'node:fs';
import path from 'node:path';

const SOURCE_DIR = path.resolve('assets/Imagenes');
const ASSETS_DIR = path.resolve('assets');
const OUT_DIR = path.resolve('public/images');

fs.mkdirSync(OUT_DIR, { recursive: true });

async function run() {
  // 1. Official Logo - copy intact without alpha-stripping halos or edge cuts
  fs.copyFileSync(
    path.join(SOURCE_DIR, 'WhatsApp Image 2026-12-01 at 10.28.40 AM (5).jpeg'),
    path.join(OUT_DIR, 'logo-ecarbon-official.jpg')
  );

  // 2. Real documentary / retail / smoker photos (uncropped originals)
  fs.copyFileSync(
    path.join(SOURCE_DIR, 'WhatsApp Image 2026-12-01 at 10.28.40 AM (4).jpeg'),
    path.join(OUT_DIR, 'exhibidor-supermercado.jpg')
  );
  fs.copyFileSync(
    path.join(SOURCE_DIR, 'WhatsApp Image 2026-12-01 at 10.28.41 AM.jpeg'),
    path.join(OUT_DIR, 'exhibidor-promotora.jpg')
  );
  fs.copyFileSync(
    path.join(SOURCE_DIR, 'WhatsApp Image 2026-12-01 at 10.28.40 AM (6).jpeg'),
    path.join(OUT_DIR, 'barril-ahumador.jpg')
  );
  fs.copyFileSync(
    path.join(SOURCE_DIR, 'WhatsApp Image 2026-12-01 at 10.28.40 AM (7).jpeg'),
    path.join(OUT_DIR, 'empaque-completo.jpg')
  );
  fs.copyFileSync(
    path.join(ASSETS_DIR, 'store_playa_rica.jpg'),
    path.join(OUT_DIR, 'punto-playa-rica.jpg')
  );
  fs.copyFileSync(
    path.join(ASSETS_DIR, 'store_canasta_amarilo.jpg'),
    path.join(OUT_DIR, 'punto-canasta-amarilo.jpg')
  );

  // 3. Clean documentary crop of chimney ignition (removing iOS status bar & text overlays)
  const chimneyImg = await Jimp.read(
    path.join(SOURCE_DIR, 'WhatsApp Image 2026-12-01 at 10.28.40 AM (9).jpeg')
  );
  const cw = chimneyImg.bitmap.width;
  const ch = chimneyImg.bitmap.height;
  await chimneyImg
    .clone()
    .crop({
      x: 0,
      y: Math.floor(ch * 0.235),
      w: cw,
      h: Math.floor(ch * 0.545),
    })
    .write(path.join(OUT_DIR, 'encendido-chimenea.jpg'));

  // 4. Clean bag + briquettes crop from banner_ecarbon_horizontal.jpg (no floating side text)
  const bannerImg = await Jimp.read(
    path.join(ASSETS_DIR, 'banner_ecarbon_horizontal.jpg')
  );
  const banW = bannerImg.bitmap.width;
  const banH = bannerImg.bitmap.height;
  await bannerImg
    .clone()
    .crop({
      x: Math.floor(banW * 0.51),
      y: Math.floor(banH * 0.375),
      w: Math.floor(banW * 0.295),
      h: Math.floor(banH * 0.505),
    })
    .write(path.join(OUT_DIR, 'hero-kraft-briquetas.jpg'));

  // 5. Clean macro crop of hexagonal briquettes on golden rice husks (zero text overlap, zero seasonal clutter)
  const catalogImg = await Jimp.read(
    path.join(SOURCE_DIR, 'WhatsApp Image 2026-12-01 at 10.28.40 AM (3).jpeg')
  );
  const cw3 = catalogImg.bitmap.width;
  const ch3 = catalogImg.bitmap.height;
  await catalogImg
    .clone()
    .crop({
      x: Math.floor(cw3 * 0.175),
      y: Math.floor(ch3 * 0.728),
      w: Math.floor(cw3 * 0.268),
      h: Math.floor(ch3 * 0.148),
    })
    .write(path.join(OUT_DIR, 'briquetas-cascarilla-macro.jpg'));

  // 6. Clean side panel of official 2.5 KG packaging (zero cropped text)
  const packImg = await Jimp.read(
    path.join(SOURCE_DIR, 'WhatsApp Image 2026-12-01 at 10.28.40 AM (7).jpeg')
  );
  const pw = packImg.bitmap.width;
  const ph = packImg.bitmap.height;
  await packImg
    .clone()
    .crop({
      x: Math.floor(pw * 0.015),
      y: Math.floor(ph * 0.015),
      w: Math.floor(pw * 0.215),
      h: Math.floor(ph * 0.945),
    })
    .write(path.join(OUT_DIR, 'empaque-historia-lateral.jpg'));

  // Right side panel ("IDEAL PARA: Barriles, Asados, Fogón, Hornos, Camping")
  await packImg
    .clone()
    .crop({
      x: Math.floor(pw * 0.76),
      y: Math.floor(ph * 0.015),
      w: Math.floor(pw * 0.225),
      h: Math.floor(ph * 0.945),
    })
    .write(path.join(OUT_DIR, 'empaque-usos-lateral.jpg'));

  console.log('Clean assets prepared successfully in public/images/');
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
