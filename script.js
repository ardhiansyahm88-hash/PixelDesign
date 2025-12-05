// DATA LAYANAN DESAIN GRAFIS - TOTAL 12 PRODUK
const services = [
    {
        id: 1,
        name: 'Logo Design',
        icon: '🎯',
        description: 'Logo profesional untuk brand Anda dengan konsep unik dan revisi unlimited',
        price: 150000,
        details: '3 Konsep • Revisi Unlimited • File AI, PNG, JPG, PDF'
    },
    {
        id: 2,
        name: 'Social Media Design',
        icon: '📱',
        description: 'Desain feed Instagram, Story, Reels, dan konten media sosial yang eye-catching',
        price: 100000,
        details: '10 Desain Feed • Story Template • Format Ready Upload'
    },
    {
        id: 3,
        name: 'Banner & Poster',
        icon: '🎪',
        description: 'Banner promosi, poster event, dan materi marketing yang menarik perhatian',
        price: 75000,
        details: 'Format Digital & Print Ready • Revisi 2x'
    },
    {
        id: 4,
        name: 'Branding Package',
        icon: '💼',
        description: 'Paket lengkap: Logo, Business Card, Letterhead, Brand Guidelines untuk bisnis Anda',
        price: 500000,
        details: 'Full Branding Identity • Brand Guideline • Stationery Design'
    },
    {
        id: 5,
        name: 'UI/UX Design',
        icon: '🖥️',
        description: 'Desain interface website atau aplikasi mobile yang user-friendly dan modern',
        price: 800000,
        details: 'Wireframe • High Fidelity Design • Interactive Prototype'
    },
    {
        id: 6,
        name: 'Illustration',
        icon: '🎨',
        description: 'Ilustrasi custom untuk berbagai kebutuhan brand, marketing, atau personal',
        price: 200000,
        details: 'Digital Illustration • Vector Format • Commercial Use'
    },
    {
        id: 7,
        name: 'Packaging Design',
        icon: '📦',
        description: 'Desain kemasan produk yang menarik dan memorable untuk meningkatkan penjualan',
        price: 350000,
        details: 'Design + Mockup 3D • Die Cut File • Print Ready'
    },
    {
        id: 8,
        name: 'Video Editing',
        icon: '🎬',
        description: 'Editing video promosi, konten sosmed, company profile dengan hasil profesional',
        price: 300000,
        details: 'Full HD Quality • Color Grading • Background Music'
    },
    {
        id: 9,
        name: 'Infographic Design',
        icon: '📊',
        description: 'Infografis yang menarik dan mudah dipahami untuk presentasi data Anda',
        price: 120000,
        details: 'Custom Design • Data Visualization • PNG & PDF Format'
    },
    {
        id: 10,
        name: 'Presentation Design',
        icon: '📈',
        description: 'Desain presentasi PowerPoint atau Google Slides yang profesional dan menarik',
        price: 180000,
        details: 'Custom Template • Master Slide • Editable Format'
    },
    {
        id: 11,
        name: 'E-Book Design',
        icon: '📚',
        description: 'Layout dan desain e-book yang menarik, profesional, dan siap publish',
        price: 250000,
        details: 'Cover Design • Interior Layout • PDF Format'
    },
    {
        id: 12,
        name: 'Mascot Design',
        icon: '🦄',
        description: 'Desain karakter maskot unik untuk brand identity atau marketing campaign',
        price: 400000,
        details: 'Character Sheet • Multiple Poses • Vector Format'
    }
];

// GANTI DENGAN NOMOR WHATSAPP ANDA (Format: 62xxx tanpa tanda +)
const SELLER_WHATSAPP = '6281234567890';

let cart = {};

// Render layanan ke halaman
function renderServices() {
    const grid = document.getElementById('servicesGrid');
    grid.innerHTML = services.map(service => `
        <div class="service-card">
            <div class="service-icon">${service.icon}</div>
            <div class="service-name">${service.name}</div>
            <div class="service-desc">${service.description}</div>
            <div class="service-details">${service.details}</div>
            <div class="service-price">Rp ${service.price.toLocaleString('id-ID')}</div>
            <button class="add-btn" onclick="addToCart(${service.id})">
                ➕ Tambah ke Keranjang
            </button>
        </div>
    `).join('');
}

// Tambah ke keranjang
function addToCart(serviceId) {
    const service = services.find(s => s.id === serviceId);
    
    if (cart[serviceId]) {
        cart[serviceId].quantity++;
    } else {
        cart[serviceId] = { ...service, quantity: 1 };
    }
    
    updateCartCount();
    
    // Animasi feedback
    const buttons = document.querySelectorAll('.add-btn');
    const btn = buttons[serviceId - 1];
    const originalText = btn.innerHTML;
    btn.innerHTML = '✅ Ditambahkan!';
    btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    btn.classList.add('success-added');
    
    setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = 'linear-gradient(135deg, var(--primary), var(--accent))';
        btn.classList.remove('success-added');
    }, 1000);
}

// Update jumlah di badge keranjang
function updateCartCount() {
    const count = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cartCount').textContent = count;
}

// Buka modal keranjang
function openCart() {
    document.getElementById('cartModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
    renderCart();
}

// Tutup modal keranjang
function closeCart() {
    document.getElementById('cartModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Render isi keranjang
function renderCart() {
    const container = document.getElementById('cartItems');
    const items = Object.values(cart);
    
    if (items.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <h3>Keranjang Masih Kosong</h3>
                <p style="margin-top: 10px;">Pilih layanan desain yang Anda butuhkan!</p>
            </div>
        `;
        document.getElementById('cartTotal').textContent = 'TOTAL: Rp 0';
        return;
    }
    
    container.innerHTML = items.map(item => `
        <div class="cart-item">
            <div class="item-info">
                <div class="item-name">${item.icon} ${item.name}</div>
                <div class="item-price">Rp ${item.price.toLocaleString('id-ID')} × ${item.quantity}</div>
            </div>
            <div class="item-controls">
                <button class="qty-btn" onclick="decreaseQty(${item.id})">−</button>
                <span class="qty-display">${item.quantity}</span>
                <button class="qty-btn" onclick="increaseQty(${item.id})">+</button>
                <button class="remove-btn" onclick="removeItem(${item.id})">🗑️ Hapus</button>
            </div>
        </div>
    `).join('');
    
    const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cartTotal').textContent = `TOTAL: Rp ${total.toLocaleString('id-ID')}`;
}

// Kurangi jumlah item
function decreaseQty(serviceId) {
    if (cart[serviceId].quantity > 1) {
        cart[serviceId].quantity--;
    } else {
        delete cart[serviceId];
    }
    updateCartCount();
    renderCart();
}

// Tambah jumlah item
function increaseQty(serviceId) {
    cart[serviceId].quantity++;
    updateCartCount();
    renderCart();
}

// Hapus item dari keranjang
function removeItem(serviceId) {
    delete cart[serviceId];
    updateCartCount();
    renderCart();
}

// Checkout - Kirim ke WhatsApp
function checkout() {
    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const email = document.getElementById('customerEmail').value.trim();
    const projectDesc = document.getElementById('projectDesc').value.trim();
    const notes = document.getElementById('customerNotes').value.trim();
    
    // Validasi input
    if (!name || !phone || !projectDesc) {
        alert('⚠️ Mohon lengkapi data: Nama, WhatsApp, dan Deskripsi Project!');
        return;
    }
    
    const items = Object.values(cart);
    if (items.length === 0) {
        alert('⚠️ Keranjang masih kosong! Pilih layanan terlebih dahulu.');
        return;
    }
    
    // Buat pesan WhatsApp
    let message = `🎨 *PESANAN BARU - PIXELDESIGN STUDIO* 🎨\n\n`;
    message += `━━━━━━━━━━━━━━━━━━━\n`;
    message += `📋 *DATA CLIENT*\n`;
    message += `━━━━━━━━━━━━━━━━━━━\n`;
    message += `👤 Nama: ${name}\n`;
    message += `📱 WhatsApp: ${phone}\n`;
    if (email) message += `✉️ Email: ${email}\n`;
    message += `\n`;
    
    message += `💼 *LAYANAN YANG DIPESAN*\n`;
    message += `━━━━━━━━━━━━━━━━━━━\n`;
    
    let total = 0;
    items.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        message += `\n${index + 1}. ${item.icon} *${item.name}*\n`;
        message += `   Jumlah: ${item.quantity}x\n`;
        message += `   Harga: Rp ${item.price.toLocaleString('id-ID')}\n`;
        message += `   Subtotal: Rp ${subtotal.toLocaleString('id-ID')}\n`;
    });
    
    message += `\n━━━━━━━━━━━━━━━━━━━\n`;
    message += `💰 *TOTAL INVESTASI: Rp ${total.toLocaleString('id-ID')}*\n`;
    message += `━━━━━━━━━━━━━━━━━━━\n\n`;
    
    message += `📝 *DESKRIPSI PROJECT*\n`;
    message += `${projectDesc}\n\n`;
    
    if (notes) {
        message += `📌 *CATATAN TAMBAHAN*\n`;
        message += `${notes}\n\n`;
    }
    
    message += `━━━━━━━━━━━━━━━━━━━\n`;
    message += `Terima kasih telah mempercayai PixelDesign Studio! 🙏\n`;
    message += `Tim kami akan segera menghubungi Anda untuk proses selanjutnya. ✨`;
    
    // Encode dan buka WhatsApp
    const waUrl = `https://wa.me/${SELLER_WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
    
    // Reset setelah checkout
    setTimeout(() => {
        cart = {};
        updateCartCount();
        closeCart();
        
        // Reset form
        document.getElementById('customerName').value = '';
        document.getElementById('customerPhone').value = '';
        document.getElementById('customerEmail').value = '';
        document.getElementById('projectDesc').value = '';
        document.getElementById('customerNotes').value = '';
        
        alert('✅ Pesanan berhasil dikirim! Silakan cek WhatsApp Anda.');
    }, 500);
}

// Tutup modal saat klik di luar
window.onclick = function(event) {
    const modal = document.getElementById('cartModal');
    if (event.target === modal) {
        closeCart();
    }
}

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', function() {
    renderServices();
});