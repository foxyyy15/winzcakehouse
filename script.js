// Fungsi Order WhatsApp
function orderWhatsApp(productName) {
    const phoneNumber = "6287799185406"; 
    const message = `Halo Winzcakehouse, saya tertarik memesan *${productName}*. Bisa dibantu proses ordernya?`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
}

// Fitur Animasi Muncul saat Scroll (Reveal Animation)
document.addEventListener("DOMContentLoaded", function() {
    const observerOptions = {
        threshold: 0.2 // Animasi jalan saat 20% elemen terlihat
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    }, observerOptions);

    // Pilih semua kartu produk untuk diberi animasi
    const productCards = document.querySelectorAll(".product-card");
    productCards.forEach((card) => observer.observe(card));
});