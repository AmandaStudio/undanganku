// ==========================================
// 1. DATA 50 TEMPLATE PERNIKAHAN (01 - 50)
// ==========================================
const templatesPernikahan = [
  { id: 'wed-01', nama: '01. Royal Burgundy Gold', bg: '#3B0914', text: '#F9F3E8', accent: '#D4AF37' },
  { id: 'wed-02', nama: '02. Emerald Javanese Gold', bg: '#0A2E25', text: '#FDFBF7', accent: '#E5C158' },
  { id: 'wed-03', nama: '03. Navy Midnight Gold', bg: '#0D1B2A', text: '#F8F9FA', accent: '#E0AA3E' },
  { id: 'wed-04', nama: '04. Ivory Classic Champagne', bg: '#FAF6EE', text: '#3E2723', accent: '#B8860B' },
  { id: 'wed-05', nama: '05. Sage Botanical Olive', bg: '#EEF3EC', text: '#263A29', accent: '#6B8E23' },
  { id: 'wed-06', nama: '06. Dusty Rose Romantic', bg: '#FBEFF2', text: '#4A202A', accent: '#C06C84' },
  { id: 'wed-07', nama: '07. Terracotta Rustic Warm', bg: '#F6EAE3', text: '#4E2A1E', accent: '#B85D3B' },
  { id: 'wed-08', nama: '08. Luxury Black & Gold', bg: '#121212', text: '#F5F5F5', accent: '#D4AF37' },
  { id: 'wed-09', nama: '09. Dusty Blue Elegance', bg: '#EBF2F7', text: '#1D3557', accent: '#457B9D' },
  { id: 'wed-10', nama: '10. Maroon & Cream Keraton', bg: '#5C1622', text: '#FFF8EB', accent: '#E6B85C' },
  { id: 'wed-11', nama: '11. Pastel Peach Blossom', bg: '#FFF2EB', text: '#5C3324', accent: '#E07A5F' },
  { id: 'wed-12', nama: '12. Lavender Mist Romantic', bg: '#F4EFFA', text: '#3D2C5E', accent: '#9B72CF' },
  { id: 'wed-13', nama: '13. Forest Pine & Gold', bg: '#132A13', text: '#ECF39E', accent: '#D4AF37' },
  { id: 'wed-14', nama: '14. Sand & Mocha Minimalist', bg: '#F5EBE0', text: '#4A3B32', accent: '#9C6644' },
  { id: 'wed-15', nama: '15. Royal Sapphire Silver', bg: '#0A192F', text: '#E6F1FF', accent: '#A8B2D1' },
  { id: 'wed-16', nama: '16. Rose Gold Blush', bg: '#FDF0F0', text: '#592E2E', accent: '#B76E79' },
  { id: 'wed-17', nama: '17. Nusantara Batik Sogan', bg: '#3E2723', text: '#FFF8E7', accent: '#D99B26' },
  { id: 'wed-18', nama: '18. Mint & Charcoal Modern', bg: '#E8F3F1', text: '#222831', accent: '#395B64' },
  { id: 'wed-19', nama: '19. Champagne & Pearl White', bg: '#FCFAF5', text: '#4A4238', accent: '#C5A880' },
  { id: 'wed-20', nama: '20. Crimson Velvet Luxury', bg: '#4A0404', text: '#FFF5E4', accent: '#F0C05A' },
  { id: 'wed-21', nama: '21. Sunda Siger Putih Emas', bg: '#FFFFFF', text: '#2C2C2C', accent: '#D4AF37' },
  { id: 'wed-22', nama: '22. Minang Merah Marawa', bg: '#6E0D14', text: '#FFF9E6', accent: '#F2C94C' },
  { id: 'wed-23', nama: '23. Lilac Dreamy Pastel', bg: '#F3E8FF', text: '#3B0764', accent: '#9333EA' },
  { id: 'wed-24', nama: '24. Olive & Warm Linen', bg: '#F4F3EE', text: '#333D29', accent: '#656D4A' },
  { id: 'wed-25', nama: '25. Bronze & Espresso', bg: '#2B1D16', text: '#F5EBE0', accent: '#DDA15E' },
  { id: 'wed-26', nama: '26. Coral Sunset Romantic', bg: '#FFF0EB', text: '#5E2318', accent: '#E76F51' },
  { id: 'wed-27', nama: '27. Ocean Teal & Pearl', bg: '#0E3B43', text: '#F7FFF7', accent: '#A8DADC' },
  { id: 'wed-28', nama: '28. Soft Gray & Rose Gold', bg: '#F2F2F2', text: '#333333', accent: '#B76E79' },
  { id: 'wed-29', nama: '29. Royal Plum & Champagne', bg: '#3C1642', text: '#FAF3DD', accent: '#E5C158' },
  { id: 'wed-30', nama: '30. Classic Cream & Forest', bg: '#FAF7F0', text: '#1B4332', accent: '#2D6A4F' },
  { id: 'wed-31', nama: '31. Bugis Makassar Sutera Emas', bg: '#4B0D16', text: '#FFF6E5', accent: '#E5B84B' },
  { id: 'wed-32', nama: '32. Bali Agung Putih & Emas', bg: '#FCFBF7', text: '#3B2F2F', accent: '#C69749' },
  { id: 'wed-33', nama: '33. Dusty Green & Ivory', bg: '#F2F5F0', text: '#2F3E34', accent: '#7A9A82' },
  { id: 'wed-34', nama: '34. Midnight Teal & Copper', bg: '#0C2D36', text: '#F4F7F6', accent: '#D98A5F' },
  { id: 'wed-35', nama: '35. Soft Mauve & Gold', bg: '#F7EDF0', text: '#4A2C36', accent: '#B87D8B' },
  { id: 'wed-36', nama: '36. Warm Taupe Minimalist', bg: '#EFEAE4', text: '#3E362E', accent: '#86705B' },
  { id: 'wed-37', nama: '37. Royal Indigo Batik', bg: '#19223C', text: '#F8F5EE', accent: '#DFB356' },
  { id: 'wed-38', nama: '38. Champagne Blush Floral', bg: '#FDF5F2', text: '#4E342E', accent: '#C88A7B' },
  { id: 'wed-39', nama: '39. Dark Olive & Gold', bg: '#253021', text: '#F7F6F0', accent: '#D4AF37' },
  { id: 'wed-40', nama: '40. Pearl Silver Classic', bg: '#F5F7F8', text: '#263238', accent: '#78909C' },
  { id: 'wed-41', nama: '41. Betawi Merah Delima Emas', bg: '#6A0F1A', text: '#FFF9EC', accent: '#F2C14E' },
  { id: 'wed-42', nama: '42. Palembang Songket Gold', bg: '#4A0812', text: '#FFF5E1', accent: '#E5B84B' },
  { id: 'wed-43', nama: '43. Soft Pistachio & Cream', bg: '#F3F7EE', text: '#2D3A2B', accent: '#7E9A68' },
  { id: 'wed-44', nama: '44. Classic White & Charcoal', bg: '#FFFFFF', text: '#1F2421', accent: '#5C6B73' },
  { id: 'wed-45', nama: '45. Sunset Peach & Gold', bg: '#FFF3E8', text: '#4A2B1D', accent: '#D9824B' },
  { id: 'wed-46', nama: '46. Royal Emerald & Silver', bg: '#08332C', text: '#F2F7F5', accent: '#B8C4C2' },
  { id: 'wed-47', nama: '47. Dusty Lilac & Ivory', bg: '#F6F0FA', text: '#3B284C', accent: '#8E6CB0' },
  { id: 'wed-48', nama: '48. Warm Sand & Olive Gold', bg: '#F6F1E7', text: '#3A3528', accent: '#9E8A4B' },
  { id: 'wed-49', nama: '49. Velvet Navy & Rose Gold', bg: '#111C33', text: '#FDF6F6', accent: '#D49A9A' },
  { id: 'wed-50', nama: '50. Grand Sultan Gold Edition', bg: '#241409', text: '#FFF8E7', accent: '#E5B84B' }
];

// ==========================================
// 2. DATA 50 TEMPLATE SUNATAN (01 - 50)
// ==========================================
const templatesSunatan = [
  { id: 'sunat-01', nama: '01. Sultan Royal Blue Gold', bg: '#0F2544', text: '#FFFFFF', accent: '#F2C94C' },
  { id: 'sunat-02', nama: '02. Islamic Emerald Mosque', bg: '#063B2C', text: '#F4F9F4', accent: '#D4AF37' },
  { id: 'sunat-03', nama: '03. Desert Sand & Bronze', bg: '#F7EFE5', text: '#3B2F2F', accent: '#A67B5B' },
  { id: 'sunat-04', nama: '04. Modern Teal Gold', bg: '#113F47', text: '#F0F7F4', accent: '#E5C158' },
  { id: 'sunat-05', nama: '05. Pure White & Gold', bg: '#FFFFFF', text: '#222222', accent: '#C59B27' },
  { id: 'sunat-06', nama: '06. Sky Blue Ceria', bg: '#E6F4FA', text: '#10375C', accent: '#2E86AB' },
  { id: 'sunat-07', nama: '07. Mint Leaf Islami', bg: '#E9F5EE', text: '#1B4332', accent: '#40916C' },
  { id: 'sunat-08', nama: '08. Navy & Silver Modern', bg: '#1B263B', text: '#E0E1DD', accent: '#A9BCD0' },
  { id: 'sunat-09', nama: '09. Warm Cream & Olive', bg: '#F8F5EC', text: '#344E41', accent: '#588157' },
  { id: 'sunat-10', nama: '10. Deep Purple Sultan', bg: '#2B124C', text: '#FBE4D8', accent: '#DFB6B2' },
  { id: 'sunat-11', nama: '11. Turquoise Arabian Night', bg: '#0B3948', text: '#F0F7F4', accent: '#F4A261' },
  { id: 'sunat-12', nama: '12. Soft Sage & Gold Leaf', bg: '#EFF5F0', text: '#264653', accent: '#C59B27' },
  { id: 'sunat-13', nama: '13. Royal Mocha & Cream', bg: '#3B2820', text: '#FAF3E0', accent: '#E6B85C' },
  { id: 'sunat-14', nama: '14. Cobalt Blue Modern', bg: '#14213D', text: '#FFFFFF', accent: '#FCA311' },
  { id: 'sunat-15', nama: '15. Pistachio & Dark Green', bg: '#E9F2E6', text: '#1B4332', accent: '#52796F' },
  { id: 'sunat-16', nama: '16. Ivory & Terracotta Gold', bg: '#FAF4ED', text: '#4A2C2A', accent: '#C86D51' },
  { id: 'sunat-17', nama: '17. Midnight Slate & Copper', bg: '#1E272E', text: '#F5F6FA', accent: '#E1B12C' },
  { id: 'sunat-18', nama: '18. Aqua Fresh Minimalist', bg: '#E3F6F5', text: '#272343', accent: '#2C698D' },
  { id: 'sunat-19', nama: '19. Golden Sand & Charcoal', bg: '#F7F1E5', text: '#2F3640', accent: '#B8860B' },
  { id: 'sunat-20', nama: "20. Zamrud Hijau Ka'bah", bg: '#042A2B', text: '#F4F9F9', accent: '#E5C158' },
  { id: 'sunat-21', nama: '21. Kubah Madinah Putih Emas', bg: '#FDFBF7', text: '#1E3A2F', accent: '#C59B27' },
  { id: 'sunat-22', nama: '22. Royal Indigo & Gold', bg: '#1D1E4E', text: '#F8F9FA', accent: '#FFD166' },
  { id: 'sunat-23', nama: '23. Soft Tosca & Silver', bg: '#E6F5F3', text: '#14453D', accent: '#2A9D8F' },
  { id: 'sunat-24', nama: '24. Warm Amber & Dark Brown', bg: '#3A2317', text: '#FFF3E2', accent: '#F4A261' },
  { id: 'sunat-25', nama: '25. Pastel Blue Awan Cerah', bg: '#EDF6F9', text: '#006D77', accent: '#83C5BE' },
  { id: 'sunat-26', nama: '26. Olive Green Nusantara', bg: '#283618', text: '#FEFAE0', accent: '#DDA15E' },
  { id: 'sunat-27', nama: '27. Cream & Royal Blue', bg: '#F8F9FA', text: '#0F2544', accent: '#1D4ED8' },
  { id: 'sunat-28', nama: '28. Burgundy Sultan Cilik', bg: '#4A0E1C', text: '#FFF8F0', accent: '#E5C158' },
  { id: 'sunat-29', nama: '29. Soft Mint & Navy', bg: '#EAF4F4', text: '#1D3557', accent: '#457B9D' },
  { id: 'sunat-30', nama: '30. Charcoal & Gold Leaf', bg: '#212529', text: '#F8F9FA', accent: '#D4AF37' },
  { id: 'sunat-31', nama: '31. Masjid Nabawi Green Gold', bg: '#0B3B2E', text: '#FAF8F1', accent: '#E6B84C' },
  { id: 'sunat-32', nama: '32. Pastel Mint & Gold', bg: '#ECF8F5', text: '#16423C', accent: '#C59B27' },
  { id: 'sunat-33', nama: '33. Royal Ocean Blue', bg: '#0A2463', text: '#FBFEF9', accent: '#F4D35E' },
  { id: 'sunat-34', nama: '34. Warm Ivory & Emerald', bg: '#FAF8F2', text: '#1B4332', accent: '#2D6A4F' },
  { id: 'sunat-35', nama: '35. Desert Gold & Maroon', bg: '#4E1116', text: '#FFF7E8', accent: '#E8C065' },
  { id: 'sunat-36', nama: '36. Soft Sky & Navy', bg: '#EBF4FA', text: '#14213D', accent: '#3A6EA5' },
  { id: 'sunat-37', nama: '37. Sage Leaf Modern', bg: '#EDF2EB', text: '#2B3A2C', accent: '#6B9080' },
  { id: 'sunat-38', nama: '38. Espresso & Gold Leaf', bg: '#2C1E16', text: '#FAF3E8', accent: '#D4AF37' },
  { id: 'sunat-39', nama: '39. Pure White & Royal Blue', bg: '#FFFFFF', text: '#0F2544', accent: '#2563EB' },
  { id: 'sunat-40', nama: '40. Teal & Warm Sand', bg: '#134E4A', text: '#FEF9EC', accent: '#FBBF24' },
  { id: 'sunat-41', nama: '41. Al-Aqsa Stone & Gold', bg: '#F6F1E7', text: '#2F2A24', accent: '#C49A3A' },
  { id: 'sunat-42', nama: '42. Royal Turquoise & Gold', bg: '#0A3D42', text: '#F2FAFA', accent: '#E8C05A' },
  { id: 'sunat-43', nama: '43. Soft Blue & Silver Star', bg: '#EDF4FA', text: '#1B365D', accent: '#5B84B1' },
  { id: 'sunat-44', nama: '44. Emerald Forest & Cream', bg: '#0F3D2E', text: '#FAF6EE', accent: '#DFB356' },
  { id: 'sunat-45', nama: '45. Pastel Peach & Mocha', bg: '#FDF3EC', text: '#4A3022', accent: '#B87B56' },
  { id: 'sunat-46', nama: '46. Midnight Blue & Pearl', bg: '#0D1B2A', text: '#F8F9FA', accent: '#CBD5E1' },
  { id: 'sunat-47', nama: '47. Olive Sage & Ivory', bg: '#F1F5EE', text: '#293B2C', accent: '#5F8565' },
  { id: 'sunat-48', nama: '48. Royal Maroon & Gold', bg: '#4E0D18', text: '#FFF8ED', accent: '#E5B84B' },
  { id: 'sunat-49', nama: '49. Clean Ivory & Bronze', bg: '#FAF7F2', text: '#382E26', accent: '#A47548' },
  { id: 'sunat-50', nama: '50. Sultan Akbar Gold Edition', bg: '#1A140E', text: '#FFF8E7', accent: '#E5B84B' }
];

// ==========================================
// 3. DATA 50 MODEL FONT UNDANGAN (01 - 50)
// ==========================================
const daftarFont = [
  "Great Vibes",
  "Playfair Display",
  "Cinzel",
  "Alex Brush",
  "Cormorant Garamond",
  "Pinyon Script",
  "Sacramento",
  "Lora",
  "Montserrat",
  "Plus Jakarta Sans",
  "Parisienne",
  "Dancing Script",
  "Allura",
  "Tangerine",
  "Italianno",
  "Libre Baskerville",
  "EB Garamond",
  "Merriweather",
  "Poppins",
  "Raleway",
  "Satisfy",
  "Marck Script",
  "Petit Formal Script",
  "Herr Von Muellerhoff",
  "Rouge Script",
  "Bodoni Moda",
  "Prata",
  "Marcellus",
  "Josefin Sans",
  "Quicksand",
  "Cookie",
  "Yellowtail",
  "Caveat",
  "Kaushan Script",
  "Mrs Saint Delafield",
  "Crimson Text",
  "PT Serif",
  "Spectral",
  "Amiri",
  "Scheherazade New",
  "Gilda Display",
  "Old Standard TT",
  "Cardo",
  "Forum",
  "Cormorant Upright",
  "Bad Script",
  "Nunito",
  "Lato",
  "Open Sans",
  "Work Sans"
];

// ==========================================
// 4. PEMUAT FONT DINAMIS GOOGLE FONTS
// ==========================================
function muatFontDinamis(namaFont) {
  try {
    var linkId = 'dynamic-google-font';
    var link = document.getElementById(linkId);
    if (!link) {
      link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      document.head.appendChild(link);
    }
    link.href = 'https://fonts.googleapis.com/css2?family=' + namaFont.replace(/ /g, '+') + ':wght@400;600;700&display=swap';
  } catch (err) {
    console.warn('Font offline fallback:', err);
  }
}

// ==========================================
// 5. GENERATOR ORNAMEN SVG (4 SUDUT & PEMBATAS)
// ==========================================
function getOrnamenSVG(tipe, warna) {
  if (tipe === 'minimalist') return '';
  var path = '';
  if (tipe === 'islamic') {
    path = '<path d="M2 2 H50 L38 14 H14 V38 L2 50 Z M18 18 H34 V34 H18 Z M22 22 H30 V30 H22 Z" fill="none" stroke="' + warna + '" stroke-width="1.8"/>';
  } else if (tipe === 'royal') {
    path = '<path d="M3 3 C22 3, 35 12, 52 6 C42 22, 42 35, 52 52 C35 42, 22 42, 6 52 C12 35, 3 22, 3 3 Z" fill="none" stroke="' + warna + '" stroke-width="1.8"/><circle cx="14" cy="14" r="3" fill="' + warna + '"/>';
  } else {
    path = '<path d="M4 4 C25 4, 45 10, 52 28 C38 22, 26 26, 20 40 C12 28, 8 18, 4 4 Z M10 10 Q25 25 40 15" fill="none" stroke="' + warna + '" stroke-width="1.8"/>';
  }

  return '<svg class="ornamen-sudut top-left" viewBox="0 0 60 60">' + path + '</svg>' +
         '<svg class="ornamen-sudut top-right" viewBox="0 0 60 60">' + path + '</svg>' +
         '<svg class="ornamen-sudut bottom-left" viewBox="0 0 60 60">' + path + '</svg>' +
         '<svg class="ornamen-sudut bottom-right" viewBox="0 0 60 60">' + path + '</svg>';
}

function getDividerSVG(warna) {
  return '<svg width="160" height="20" viewBox="0 0 160 20">' +
         '<line x1="10" y1="10" x2="65" y2="10" stroke="' + warna + '" stroke-width="1.2"/>' +
         '<polygon points="80,3 87,10 80,17 73,10" fill="' + warna + '"/>' +
         '<line x1="95" y1="10" x2="150" y2="10" stroke="' + warna + '" stroke-width="1.2"/>' +
         '</svg>';
}

// ==========================================
// 6. INISIALISASI & FILTER DROPDOWN
// ==========================================
function initApp() {
  var fontSelect = document.getElementById('pilihFont');
  if (fontSelect && fontSelect.options.length === 0) {
    for (var i = 0; i < daftarFont.length; i++) {
      var opt = document.createElement('option');
      opt.value = daftarFont[i];
      var nomor = (i + 1 < 10 ? '0' : '') + (i + 1);
      opt.textContent = nomor + '. ' + daftarFont[i];
      fontSelect.appendChild(opt);
    }
  }
  filterTemplate();
}

function filterTemplate() {
  var jenisEl = document.getElementById('jenisAcara');
  var tplSelect = document.getElementById('pilihTemplate');
  if (!jenisEl || !tplSelect) return;

  var jenis = jenisEl.value;
  tplSelect.innerHTML = '';
  var list = (jenis === 'pernikahan') ? templatesPernikahan : templatesSunatan;
  for (var i = 0; i < list.length; i++) {
    var opt = document.createElement('option');
    opt.value = i;
    opt.textContent = list[i].nama;
    tplSelect.appendChild(opt);
  }
  renderUndangan();
}

function toggleFormAcara() {
  var jenis = document.getElementById('jenisAcara').value;
  document.getElementById('formPernikahan').style.display = (jenis === 'pernikahan') ? 'block' : 'none';
  document.getElementById('formSunatan').style.display = (jenis === 'sunatan') ? 'block' : 'none';
}

function uploadFoto(event) {
  var file = event.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function(e) {
    document.getElementById('outFoto').src = e.target.result;
  };
  reader.readAsDataURL(file);
}

// ==========================================
// 7. RENDER PRATINJAU UNDANGAN 2 HALAMAN
// ==========================================
function renderUndangan() {
  var jenisEl = document.getElementById('jenisAcara');
  var tplSelect = document.getElementById('pilihTemplate');
  var fontSelect = document.getElementById('pilihFont');
  var ornamenSelect = document.getElementById('pilihOrnamen');
  if (!jenisEl || !tplSelect || !fontSelect) return;

  var jenis = jenisEl.value;
  var tplIdx = parseInt(tplSelect.value || '0', 10);
  var list = (jenis === 'pernikahan') ? templatesPernikahan : templatesSunatan;
  var tpl = list[tplIdx] || list[0];
  var font = fontSelect.value || 'Great Vibes';
  var ornamen = ornamenSelect ? ornamenSelect.value : 'floral';

  muatFontDinamis(font);

  var ids = ['kartu-depan', 'kartu-isi'];
  for (var i = 0; i < ids.length; i++) {
    var el = document.getElementById(ids[i]);
    if (el) {
      el.style.backgroundColor = tpl.bg;
      el.style.color = tpl.text;
      el.style.border = '4px solid ' + tpl.accent;
      el.style.fontFamily = "'" + font + "', Georgia, serif";
    }
  }

  var svgHTML = getOrnamenSVG(ornamen, tpl.accent);
  document.getElementById('ornamen-depan').innerHTML = svgHTML;
  document.getElementById('ornamen-isi').innerHTML = svgHTML;
  document.getElementById('divider-atas').innerHTML = getDividerSVG(tpl.accent);

  document.getElementById('outNamaTamu').textContent = document.getElementById('inNamaTamu').value;
  document.getElementById('outAlamatTamu').textContent = document.getElementById('inAlamatTamu').value;
  document.getElementById('outSalam').textContent = document.getElementById('inSalam').value;

  var waktuVal = document.getElementById('inWaktu').value;
  document.getElementById('outWaktu').textContent = waktuVal;
  document.getElementById('outTanggalSampul').textContent = waktuVal.split('•')[0].trim();
  document.getElementById('outLokasi').textContent = document.getElementById('inLokasi').value;
  document.getElementById('outPenutup').textContent = document.getElementById('inPenutup').value;

  var turutVal = document.getElementById('inTurut').value.trim();
  document.getElementById('outTurutBox').style.display = turutVal ? 'block' : 'none';
  document.getElementById('outTurut').textContent = turutVal;

  if (jenis === 'pernikahan') {
    var pria = document.getElementById('inPria').value;
    var wanita = document.getElementById('inWanita').value;
    var ortuPria = document.getElementById('inOrtuPria').value;
    var ortuWanita = document.getElementById('inOrtuWanita').value;

    document.getElementById('outJudulSampul').textContent = 'UNDANGAN PERNIKAHAN';
    document.getElementById('outNamaSampul').textContent = pria + ' & ' + wanita;
    document.getElementById('outPengantar').textContent = 'Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan acara pernikahan putra-putri kami:';
    document.getElementById('outBlokNama').innerHTML =
      '<div class="nama-mempelai-isi" style="color:' + tpl.accent + '">' + pria + '</div>' +
      '<div class="nama-ortu">' + ortuPria + '</div>' +
      '<div class="dan-symbol">&amp;</div>' +
      '<div class="nama-mempelai-isi" style="color:' + tpl.accent + '">' + wanita + '</div>' +
      '<div class="nama-ortu">' + ortuWanita + '</div>';
  } else {
    var anak = document.getElementById('inAnakSunat').value;
    var ortu = document.getElementById('inOrtuSunat').value;

    document.getElementById('outJudulSampul').textContent = 'WALIMATUL KHITAN';
    document.getElementById('outNamaSampul').textContent = anak;
    document.getElementById('outPengantar').textContent = 'Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan tasyakuran khitan putra kami:';
    document.getElementById('outBlokNama').innerHTML =
      '<div class="nama-mempelai-isi" style="color:' + tpl.accent + '">' + anak + '</div>' +
      '<div class="nama-ortu">' + ortu + '</div>';
  }

  var qrContainer = document.getElementById('qrcode');
  if (qrContainer) {
    qrContainer.innerHTML = '';
    if (typeof QRCode !== 'undefined') {
      try {
        new QRCode(qrContainer, {
          text: document.getElementById('inMaps').value || 'https://maps.google.com',
          width: 60,
          height: 60
        });
      } catch (e) {}
    }
  }
}

// ==========================================
// 8. EKSPOR PDF (DUKUNGAN NATIVE APK & BROWSER)
// ==========================================
function unduhPDF() {
  var element = document.getElementById('area-cetak-pdf');
  var btn = document.querySelector('.btn-gold');
  var teksAsli = btn ? btn.textContent : 'Unduh PDF Siap Cetak (2 Halaman)';

  if (typeof html2pdf === 'undefined') {
    alert('Library PDF sedang dimuat. Pastikan koneksi internet aktif lalu coba lagi.');
    return;
  }

  if (btn) {
    btn.textContent = '⏳ Sedang Memproses PDF...';
    btn.disabled = true;
  }

  var opt = {
    margin: 0.2,
    filename: 'UndanganKu-AmandaStudio.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 2, useCORS: true, logging: false },
    jsPDF: { unit: 'in', format: 'a5', orientation: 'portrait' }
  };

  if (window.cordova && window.resolveLocalFileSystemURL) {
    html2pdf().set(opt).from(element).outputPdf('blob').then(function(pdfBlob) {
      var folderPath = cordova.file.externalRootDirectory + 'Download/';
      var fileName = 'UndanganKu-' + Date.now() + '.pdf';

      window.resolveLocalFileSystemURL(folderPath, function(dirEntry) {
        dirEntry.getFile(fileName, { create: true, exclusive: false }, function(fileEntry) {
          fileEntry.createWriter(function(fileWriter) {
            fileWriter.onwriteend = function() {
              if (btn) { btn.textContent = teksAsli; btn.disabled = false; }
              alert('✅ PDF berhasil disimpan di folder Download:\n' + fileName);
              if (cordova.plugins && cordova.plugins.fileOpener2) {
                cordova.plugins.fileOpener2.open(fileEntry.nativeURL, 'application/pdf');
              }
            };
            fileWriter.onerror = function(err) {
              if (btn) { btn.textContent = teksAsli; btn.disabled = false; }
              alert('Gagal menyimpan file PDF: ' + err.toString());
            };
            fileWriter.write(pdfBlob);
          });
        }, function(err) {
          if (btn) { btn.textContent = teksAsli; btn.disabled = false; }
          alert('Gagal membuat file di folder Download. Periksa izin penyimpanan aplikasi.');
        });
      }, function(err) {
        if (btn) { btn.textContent = teksAsli; btn.disabled = false; }
        alert('Folder Download tidak dapat diakses.');
      });
    }).catch(function(e) {
      if (btn) { btn.textContent = teksAsli; btn.disabled = false; }
      alert('Terjadi kesalahan saat membuat PDF: ' + e.message);
    });
  } else {
    html2pdf().set(opt).from(element).save().then(function() {
      if (btn) { btn.textContent = teksAsli; btn.disabled = false; }
    }).catch(function() {
      if (btn) { btn.textContent = teksAsli; btn.disabled = false; }
      window.print();
    });
  }
}

// ==========================================
// 9. BAGIKAN WHATSAPP
// ==========================================
function kirimWhatsApp() {
  var tamu = document.getElementById('inNamaTamu').value;
  var acara = document.getElementById('outNamaSampul').textContent;
  var waktu = document.getElementById('inWaktu').value;
  var lokasi = document.getElementById('inLokasi').value;
  var maps = document.getElementById('inMaps').value;

  var pesan = 'Kepada Yth. *' + tamu + '*\n\n' +
    'Tanpa mengurangi rasa hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada acara *' + acara + '*.\n\n' +
    '📅 Waktu: ' + waktu + '\n' +
    '📍 Tempat: ' + lokasi + '\n' +
    '🗺 Google Maps: ' + maps + '\n\n' +
    'Merupakan suatu kehormatan bagi kami apabila berkenan hadir.';
  window.open('https://wa.me/?text=' + encodeURIComponent(pesan), '_blank');
}

// Jalankan segera di WebView Android / Cordova / Browser
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}
document.addEventListener('deviceready', initApp, false);
window.onload = initApp;
