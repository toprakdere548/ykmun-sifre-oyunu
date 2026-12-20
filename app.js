const db = window.supabase.createClient(
  'https://dcirablbhdxpswfwfibg.supabase.co',
  'sb_publishable_0exM0nZwobK5D5N_-PPO3Q_C9m0uns8' // kendi publishable key'ini buraya yaz
);

const messages = {
  tamam: 'Success! You found the code.',
  zaten: 'You already found this code.',
  kullanildi: 'Someone else found this code first.',
  yanlis: 'Wrong code. Try again.',
  bekle: 'Too many tries. Wait one minute.',
  isimyok: 'Please enter your name.',
  hata: 'Something went wrong. Try again.',
  bilinmeyen: 'Unknown response.'
};

document.getElementById('gonder').onclick = async () => {
  const isim = document.getElementById('isim').value;
  const kod = document.getElementById('kod').value;
  const sonuc = document.getElementById('sonuc');

  const { data, error } = await db.rpc('kod_gonder', {
    p_isim: isim,
    p_kod: kod
  });

  if (error) {
    sonuc.textContent = messages.hata;
    console.error(error);
    return;
  }

  let metin = messages[data.durum] || messages.bilinmeyen;

  if (data.durum === 'tamam') {
    metin += ` (${data.bulunan}/${data.toplam} codes found)`;
  }

  sonuc.textContent = metin;
};

// QR'dan gelen şifreyi kutuya yerleştirir
const params = new URLSearchParams(window.location.search);
const gelenKod = params.get('kod');
if (gelenKod) {
  document.getElementById('kod').value = gelenKod;
}