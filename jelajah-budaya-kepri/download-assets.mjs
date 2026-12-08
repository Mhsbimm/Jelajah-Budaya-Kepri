// Mengunduh semua gambar desain Figma ke assets/img. Jalankan: node download-assets.mjs
// Link Figma bersifat sementara (~7 hari sejak 7 Des 2026).
import { writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const B = 'https://www.figma.com/api/mcp/asset';
const LIST = `hero-bg.png 22964550-4a4d-4911-b64f-d10e2e1f4245/adf97.png
logo.png 22964550-4a4d-4911-b64f-d10e2e1f4245/7f7c3.png
icon-search.png 22964550-4a4d-4911-b64f-d10e2e1f4245/0dcd7.png
icon-user.png 22964550-4a4d-4911-b64f-d10e2e1f4245/e81ba.png
icon-home.png 22964550-4a4d-4911-b64f-d10e2e1f4245/e1fe1.png
icon-book.png 22964550-4a4d-4911-b64f-d10e2e1f4245/7619e.png
icon-fork.png 22964550-4a4d-4911-b64f-d10e2e1f4245/da691.png
icon-info.png 22964550-4a4d-4911-b64f-d10e2e1f4245/bb79d.png
icon-arrow.png 22964550-4a4d-4911-b64f-d10e2e1f4245/7baa2.png
icon-youtube.png 22964550-4a4d-4911-b64f-d10e2e1f4245/29b40.png
icon-instagram.png 22964550-4a4d-4911-b64f-d10e2e1f4245/6a404.png
budaya-limas-panggung.png a2d32492-78ce-467e-8746-1c9b90dd3105/f18e3.png
budaya-belah-bubung.png a2d32492-78ce-467e-8746-1c9b90dd3105/6ef2d.png
tari-zapin-semua.png a2d32492-78ce-467e-8746-1c9b90dd3105/830db.png
tari-melemang-semua.png a2d32492-78ce-467e-8746-1c9b90dd3105/408a5.png
rumah-atap-limas-potong.png a2d32492-78ce-467e-8746-1c9b90dd3105/c65ff.png
rumah-atap-lipat-kajang.png a2d32492-78ce-467e-8746-1c9b90dd3105/6dda2.png
rumah-atap-lontik.png 3ddb46c1-11e3-4e71-8934-e29b2677a207/217ac.png
rumah-selaso-jatuh-kembar.png 3ddb46c1-11e3-4e71-8934-e29b2677a207/4da50.png
rumah-perabung-panjang.png 3ddb46c1-11e3-4e71-8934-e29b2677a207/8207a.png
icon-tiktok.png 3ddb46c1-11e3-4e71-8934-e29b2677a207/ee617.png
icon-facebook.png 3ddb46c1-11e3-4e71-8934-e29b2677a207/85a78.png
tari-zapin.png eb6a021b-3a7b-42a4-bf6f-56779a155687/02e8a.png
tari-jogi.png eb6a021b-3a7b-42a4-bf6f-56779a155687/288d2.png
tari-joget-dangkong.png eb6a021b-3a7b-42a4-bf6f-56779a155687/0dfb4.png
tari-melemang.png eb6a021b-3a7b-42a4-bf6f-56779a155687/a7921.png
tari-inai.png eb6a021b-3a7b-42a4-bf6f-56779a155687/31a72.png
tari-mendu.png eb6a021b-3a7b-42a4-bf6f-56779a155687/0f78d.png
makanan-gonggong.png 23d95274-8d9a-4739-a3da-4d01775e8eb2/e8a90.png
makanan-gonggong-2.png 23d95274-8d9a-4739-a3da-4d01775e8eb2/70acd.png
makanan-tepung-gomak.png 23d95274-8d9a-4739-a3da-4d01775e8eb2/31ae3.png
makanan-mi-lendir.png 23d95274-8d9a-4739-a3da-4d01775e8eb2/42e8e.png
makanan-mie-sagu.png 23d95274-8d9a-4739-a3da-4d01775e8eb2/e6a40.png
makanan-tepung-gomak-2.png 23d95274-8d9a-4739-a3da-4d01775e8eb2/38a46.png
minuman-dohot.png 9318fa66-9020-46ff-9600-928c13dce706/e9f6b.png
minuman-kopi-rempah.png 9318fa66-9020-46ff-9600-928c13dce706/df6dc.png
minuman-mangga.png 9318fa66-9020-46ff-9600-928c13dce706/0cd27.png
minuman-es-teh.png 9318fa66-9020-46ff-9600-928c13dce706/c3eee.png
minuman-rempah.png 9318fa66-9020-46ff-9600-928c13dce706/33048.png
minuman-kopi-hitam.png 9318fa66-9020-46ff-9600-928c13dce706/e352a.png
about-cafe.png bbbef14d-9ea3-476d-b1cd-7a31d6833b01/90b1e.png
icon-shield.png bbbef14d-9ea3-476d-b1cd-7a31d6833b01/1f539.png`;
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'assets', 'img');
await mkdir(dir, { recursive: true });
let fail = 0;
for (const line of LIST.trim().split('\n')) {
  const [name, p] = line.trim().split(/\s+/);
  try {
    const r = await fetch(`${B}/${p}`);
    if (!r.ok) throw new Error('HTTP ' + r.status);
    await writeFile(path.join(dir, name), Buffer.from(await r.arrayBuffer()));
    console.log('ok   ', name);
  } catch (e) { fail++; console.log('GAGAL', name, e.message); }
}
console.log('Selesai. Gagal:', fail);
