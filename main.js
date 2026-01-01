const API_KEY = "AIzaSyDHciT9NK0AcRf92kUXl3l2k1BLs5eL_uo"; // Dán API Key vào đây

// 1. Chức năng phát âm mẫu (Sử dụng giọng nói hệ thống)
function playSample() {
    const text = document.getElementById('current-char').innerText;
    const msg = new SpeechSynthesisUtterance(text);
    msg.lang = 'vi-VN';
    window.speechSynthesis.speak(msg);
}

// 2. Chức năng nhận diện giọng nói của bé
const recordBtn = document.getElementById('record-btn');
const feedback = document.getElementById('feedback');

if ('webkitSpeechRecognition' in window) {
    const recognition = new webkitSpeechRecognition();
    recognition.lang = 'vi-VN';

    recordBtn.onclick = () => {
        recognition.start();
        feedback.innerText = "cô đang nghe con đây...";
    };

    recognition.onresult = (event) => {
        const result = event.results[0][0].transcript.toLowerCase();
        analyzeVoice(result);
    };
}

// 3. Dùng AI để nhận xét (Gửi dữ liệu lên Gemini)
async function analyzeVoice(beNoi) {
    const chuCai = document.getElementById('current-char').innerText;
    
    // Gọi Gemini để lấy câu trả lời thân thiện
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            contents: [{ parts: [{ text: `Đứa trẻ 5 tuổi nói là "${beNoi}", chữ mẫu là "${chuCai}". Hãy đóng vai cô giáo mầm non Việt Nam nhận xét thật thân thiện, ngắn gọn.` }] }]
        })
    });

    const data = await response.json();
    const loiNhanXet = data.candidates[0].content.parts[0].text;
    
    feedback.innerText = loiNhanXet;
    
    // Đọc lời nhận xét bằng giọng nói
    const msg = new SpeechSynthesisUtterance(loiNhanXet);
    msg.lang = 'vi-VN';
    window.speechSynthesis.speak(msg);
}

// 4. Logic trò chơi đơn giản
function checkGame(selected) {
    if(selected === 'o') {
        alert("con giỏi quá! đúng là con mèo rồi.");
    } else {
        alert("con thử lại nhé!");
    }
}