const db = window.supabase.createClient(
  'https://dcirablbhdxpswfwfibg.supabase.co',
  'sb_publishable_0exM0nZwobK5D5N_-PPO3Q_C9m0uns8'
);

const mesajlar = {
  tamam: 'Tebrikler, şifre kabul edildi!',
  zaten: 'Bu şifreyi zaten girdin.',
  kullanildi: 'Bu şifre başkası tarafından bulundu.',
  yanlis: 'Şifre yanlış, tekrar dene.',
  bekle: 'Çok fazla deneme yaptın. 1 dakika bekleyip tekrar dene.',
  isimyok: 'Lütfen adını yaz.'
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
    sonuc.textContent = 'Bir hata oldu.';
    console.error(error);
    return;
  }

  let metin = mesajlar[data.durum] || 'Bilinmeyen bir cevap geldi.';

  if (data.durum === 'tamam') {
    metin += ` (${data.bulunan}/${data.toplam} şifre bulundu)`;
  }

  sonuc.textContent = metin;
};

const params = new URLSearchParams(window.location.search);
const gelenKod = params.get('kod');
if (gelenKod) {
  document.getElementById('kod').value = gelenKod;
}
