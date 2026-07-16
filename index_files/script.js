function pindahHalaman(namaHalaman) {
// Sembunyiokan Halaman
document.querySelectorAll('.page-view').forEach(function (el) {
    el.classList.remove('active');
});

//ta,pilkan halaman yang dipilih
const target = document.getElementById('page-' + namaHalaman);
if (target) target.classList.add('active');

//update class active di navbar ;ink
document.querySelectorAll('.nav-link-page').forEach (function (link) {
    const isActive = link.getAttribute('data-page') === namaHalaman;
    link.classList.toggle('active', isActive);
    link.classList.toggle('text-white', isActive);
    link.classList.toggle('text-white-50', !isActive);
});

//scroll ke atas setiap pindah halaman
window.scrollTo({ top: 0, behavior: 'instant'});

$('#navbarLinks').collaps('hide');

if (namaHalaman === 'akademik') {
    setTimeout(function () {
        $('[data-spy="scroll"]').each(function () {
            $(this).scrollspy('refresh');
        });
    }, 50);
  }
}

//pasang event listener ke semua elemen yang punya data-page
document.querySelectorAll('[data-page]').forEach(function (el) {
    el.addEventListener('click', function (e) {
        e.preventDefault();
        pindahHalaman(this.getAttribute('data-page'));
    });
});





