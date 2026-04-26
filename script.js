function createParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
        container.appendChild(particle);
    }
}

function getServiceName() {
    const params = new URLSearchParams(window.location.search);
    const service = params.get('service');
    if (service) {
        const el = document.getElementById('serviceName');
        if (el) el.textContent = 'الخدمة: ' + decodeURIComponent(service);
    }
}

function handleOrder() {
    const form = document.getElementById('orderForm');
    if (!form) return;
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        const phone = document.getElementById('phone').value;
        const notes = document.getElementById('notes').value;
        const params = new URLSearchParams(window.location.search);
        const service = decodeURIComponent(params.get('service') || 'غير محدد');
        const TOKEN = '8733225866:AAE30Bg8MSnZQeC-Zn5O5G_KNpCyBA6dSgE';
        const CHAT_ID = '6267242498';
        const message = `🛒 <b>طلب جديد!</b>

📦 الخدمة: ${service}
📱 الرقم: ${phone}
📝 الملاحظات: ${notes || 'لا يوجد'}`;
        try {
            const response = await fetch(`https://api.telegram.org/bot${TOKEN}/sendMessage`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ chat_id: CHAT_ID, text: message, parse_mode: 'HTML' })
            });
            const data = await response.json();
            if (data.ok) {
                alert('✅ تم إرسال طلبك بنجاح! سنتواصل معك قريباً.');
                form.reset();
            } else {
                alert('❌ حدث خطأ، جرب التواصل عبر تلجرام.');
            }
        } catch (error) {
            console.error(error);
            alert('❌ حدث خطأ في الاتصال، جرب التواصل عبر تلجرام.');
        }
    });
}

document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    getServiceName();
    handleOrder();
});