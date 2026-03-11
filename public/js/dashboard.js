const user = JSON.parse(localStorage.getItem('user'));

if (!user) {
  window.location = 'index.html';
}

const greeting = document.getElementById('greeting');

async function cekAbsen() {
  const today = new Date().toISOString().split('T')[0];

  const res = await fetch(
    'https://script.google.com/macros/s/PASTE_URL/exec?username=' +
      user.username
  );

  const data = await res.json();

  if (data.sudah) {
    greeting.innerHTML =
      'Halo, <b>' +
      (user.nama || user.username) +
      '</b><br>ANDA TELAH ABSEN HARI INI';
  } else {
    greeting.innerHTML =
      'Halo, <b>' +
      (user.nama || user.username) +
      '</b><br>SILAHKAN ABSEN TERLEBIH DAHULU';
  }
}

cekAbsen();
