const user = JSON.parse(localStorage.getItem('user'));

const API_URL =
  'https://script.google.com/macros/s/AKfycbxKTOU8gJAzZsq0w2mYr_QAQewaR47x2gzFe8H1ItCx9B20HEmMz6O0rXlgCfxCSzPMUQ/exec';

document.getElementById('btnAbsen').onclick = async function () {
  const data = {
    username: user.username,
    nama: user.nama || user.username,
    waktu: new Date().toLocaleTimeString(),
  };

  await fetch(API_URL, {
    method: 'POST',
    body: JSON.stringify(data),
  });

  alert('Absen berhasil');
};
