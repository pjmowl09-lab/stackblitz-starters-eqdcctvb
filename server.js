const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

const users = [
  {
    username: 'admin',
    password: '123',
    menu: ['Dashboard', 'Users', 'Settings'],
  },
  {
    username: 'kasir',
    password: '123',
    menu: ['Dashboard', 'Transaksi'],
  },
  {
    username: 'gudang',
    password: '123',
    menu: ['Dashboard', 'Stok Barang'],
  },
];

app.post('/login', (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    (u) => u.username === username && u.password === password
  );

  if (!user) {
    return res.status(401).json({ message: 'Login gagal' });
  }

  res.json({
    username: user.username,
    menu: user.menu,
  });
});

app.listen(3000, () => {
  console.log('Server jalan di port 3000');
});
