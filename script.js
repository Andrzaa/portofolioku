const daftarKotak = document.querySelectorAll(".kotak-konten");

daftarKotak.forEach(function(kotak) {
  kotak.addEventListener("click", function() {
    const tujuan = kotak.getAttribute("data-url");
    window.location.href = tujuan;
  });
});

