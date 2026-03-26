async function generate() {
    const chars = document.getElementById('chars').value;
    const count = parseInt(document.getElementById('count').value);
    const length = parseInt(document.getElementById('length').value);
    
    const resultsDiv = document.getElementById('usernames-list');
    resultsDiv.innerHTML = '<p>⏳ جاري التوليد والفحص...</p>';
    
    // توليد اليوزرات
    const usernames = [];
    for (let i = 0; i < count; i++) {
        let username = '';
        for (let j = 0; j < length; j++) {
            username += chars[Math.floor(Math.random() * chars.length)];
        }
        usernames.push(username);
    }
    
    // عرض النتائج
    resultsDiv.innerHTML = '';
    for (const username of usernames) {
        const item = document.createElement('div');
        item.className = 'username-item';
        item.textContent = username;
        item.onclick = () => copyToClipboard(username);
        item.title = 'اضغط للنسخ - تحقق يدويًا على Instagram';
        resultsDiv.appendChild(item);
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text);
    alert(`📋 تم نسخ: ${text}\n\nافتح Instagram وجرب التسجيل بهذا الاسم`);
}