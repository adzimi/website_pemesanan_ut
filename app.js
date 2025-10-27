// ===== LOGIN =====
function login(){
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  if(email==="admin@ut.ac.id" && password==="12345"){
    localStorage.setItem('login',true);
    location.href='bahan.html';
  } else alert("Email atau password salah");
}

function isLoggedIn(){ return localStorage.getItem('login')=== "true"; }
function logout(){ localStorage.removeItem('login'); }

// ===== RENDER BAHAN AJAR =====
function renderBahanKartu(){
  const container = document.getElementById("bahanList");
  if(!container) return;
  container.innerHTML="";
  bahanAjarList.forEach(buku=>{
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${buku.gambar}" alt="${buku.nama}" class="buku-img"/>
      <h3>${buku.nama}</h3>
      <p>Kode: ${buku.kode}</p>
      <p>Harga: Rp${buku.harga.toLocaleString()}</p>
      <button onclick="pesanBuku(${buku.id})">Pesan</button>
    `;
    container.appendChild(card);
  });
}

// ===== PESAN BUKU =====
function pesanBuku(id){
  const buku = bahanAjarList.find(b=>b.id===id);
  const histori = JSON.parse(localStorage.getItem("histori")) || [];
  const nomorTransaksi = 'TRX'+Math.floor(Math.random()*1000000);
  
  // generate DO unik
  let lastDO = 2525000;
  if(histori.length>0){
    const last = Math.max(...histori.map(h=>parseInt(h.DO)));
    lastDO = last;
  }
  const DO = (lastDO + 1).toString();

  const jumlahBeli = Math.floor(Math.random()*3)+3;
  const progressSimulasi = [70,80,90];
  const progress = progressSimulasi[Math.floor(Math.random()*progressSimulasi.length)];

  const transaksi = {
    nomorTransaksi, DO, namaUser: "Admin UT",
    item: buku.nama, jenisItem: "Buku", kodeBuku: buku.kode,
    harga: buku.harga, jumlah: jumlahBeli,
    total: buku.harga*jumlahBeli,
    tanggal: new Date().toLocaleString(),
    status: "Sedang dikirim",
    progress
  };

  histori.push(transaksi);
  localStorage.setItem("histori", JSON.stringify(histori));
  alert(`${buku.nama} berhasil dipesan (${jumlahBeli} buku). DO: ${DO}, Status pengiriman: ${progress}%`);
}

// ===== RENDER HISTORI =====
function renderHistori(keyword=""){
  const container = document.getElementById("historiList");
  const histori = JSON.parse(localStorage.getItem("histori")) || [];
  if(!container) return;
  container.innerHTML="";
  let filtered = histori;

  if(keyword){
    keyword = keyword.toLowerCase();
    filtered = histori.filter(trx => 
        trx.DO.includes(keyword) || 
        trx.item.toLowerCase().includes(keyword)
    );
  }

  filtered.forEach((trx,index)=>{
    const card = document.createElement("div");
    card.classList.add("histori-card");
    card.innerHTML = `
      <h3>${trx.item} (${trx.kodeBuku})</h3>
      <p><strong>Nomor Transaksi:</strong> ${trx.nomorTransaksi}</p>
      <p><strong>DO:</strong> ${trx.DO}</p>
      <p><strong>Nama User:</strong> ${trx.namaUser}</p>
      <p><strong>Jumlah:</strong> ${trx.jumlah}</p>
      <p><strong>Tanggal:</strong> ${trx.tanggal}</p>
      <p><strong>Status:</strong> ${trx.status}</p>
      <div class="progress-container">
        <div class="progress-bar" id="progress${index}">0%</div>
      </div>
    `;
    container.appendChild(card);
  });
}

// ===== REKAP BUKU TERJUAL =====
function tampilRekap(){
  const histori = JSON.parse(localStorage.getItem("histori")) || [];
  const rekap = {};
  histori.forEach(trx=>{
    if(!rekap[trx.item]) rekap[trx.item]=0;
    rekap[trx.item] += trx.jumlah;
  });
  const rekDiv = document.getElementById('rekapContainer');
  let html = "<h3>Rekap Buku Terjual:</h3><ul>";
  for(const buku in rekap){ html += `<li>${buku} : ${rekap[buku]} terjual</li>`;}
  html += "</ul>";
  rekDiv.innerHTML = html;
}

// ===== PROGRESS BAR =====
function renderLaporanProgress(){
  const histori = JSON.parse(localStorage.getItem("histori")) || [];
  histori.forEach((trx,index)=>{
    let progress = 0;
    const bar = document.getElementById(`progress${index}`);
    if(!bar) return;
    const interval = setInterval(()=>{
      if(progress >= trx.progress){ clearInterval(interval); bar.textContent = trx.progress + "%"; }
      else { 
        progress += Math.floor(Math.random()*5)+1; 
        if(progress>trx.progress) progress=trx.progress; 
        bar.style.width = progress + "%"; 
        bar.textContent = progress + "%"; 
      }
    },500);
  });
}
