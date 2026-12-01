import { Jimp } from 'jimp';
import path from 'path';

async function main() {
  try {
    console.log('Loading banner image...');
    const banner = await Jimp.read('assets/banner_ecarbon_horizontal.jpg');
    const bw = banner.bitmap.width;
    const bh = banner.bitmap.height;
    console.log(`Banner dimensions: ${bw}x${bh}`);

    // Product bag & briquettes (center-right section of the banner)
    // In the horizontal banner, bag is located around x: 50% to 84%, y: 36% to 85%
    const bagCrop = banner.clone().crop({
      x: Math.floor(bw * 0.49),
      y: Math.floor(bh * 0.36),
      w: Math.floor(bw * 0.35),
      h: Math.floor(bh * 0.52)
    });
    await bagCrop.write('assets/product_bag_briquettes.jpg');
    console.log('Saved assets/product_bag_briquettes.jpg');

    // BBQ grill & meat (right side of the banner)
    const bbqCrop = banner.clone().crop({
      x: Math.floor(bw * 0.72),
      y: Math.floor(bh * 0.38),
      w: Math.floor(bw * 0.27),
      h: Math.floor(bh * 0.46)
    });
    await bbqCrop.write('assets/bbq_grill_meat.jpg');
    console.log('Saved assets/bbq_grill_meat.jpg');

    // Flyer puntos de venta
    console.log('Loading flyer puntos venta...');
    const flyer = await Jimp.read('assets/flyer_puntos_venta.jpg');
    const fw = flyer.bitmap.width;
    const fh = flyer.bitmap.height;
    console.log(`Flyer dimensions: ${fw}x${fh}`);

    // Left photo: Supermercado Playa Rica
    // In flyer_puntos_venta.jpg, middle section has 2 photos side by side
    const playaRica = flyer.clone().crop({
      x: Math.floor(fw * 0.03),
      y: Math.floor(fh * 0.37),
      w: Math.floor(fw * 0.46),
      h: Math.floor(fh * 0.25)
    });
    await playaRica.write('assets/store_playa_rica.jpg');
    console.log('Saved assets/store_playa_rica.jpg');

    // Right photo: La Canasta Campesina Amarilo
    const amarilo = flyer.clone().crop({
      x: Math.floor(fw * 0.51),
      y: Math.floor(fh * 0.37),
      w: Math.floor(fw * 0.46),
      h: Math.floor(fh * 0.25)
    });
    await amarilo.write('assets/store_canasta_amarilo.jpg');
    console.log('Saved assets/store_canasta_amarilo.jpg');

    console.log('All crops generated successfully!');
  } catch (err) {
    console.error('Error cropping images:', err);
  }
}

main();
