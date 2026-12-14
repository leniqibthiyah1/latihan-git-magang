import './style.css'

document.querySelector('#app').innerHTML = `
  <h1>Latihan Git & GitHub</h1>
  <p>Selamat datang di proyek latihan magang saya!</p>

  <button id="tombol">Klik Saya</button>
  <p id="hasil">Jumlah klik: 0</p>
`

let jumlah = 0

document.querySelector('#tombol').addEventListener('click', function() {
  jumlah++
  document.querySelector('#hasil').textContent = `Jumlah klik: ${jumlah}`
})
