// Gerekli HTML elementlerini seçme
const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const bodyElement = document.body; 
const chatContainer = document.querySelector('.chatbot-container'); 

// !!! UYGULAMA GİRİŞ ANİMASYONU BAŞLATMA !!!
// Sayfa yüklendiğinde body'deki initial-hidden sınıfını kaldırarak animasyonu başlatır
window.addEventListener('load', () => {
    // Küçük bir gecikme ekliyoruz ki tarayıcı CSS'i yüklesin
    setTimeout(() => {
        if (bodyElement) bodyElement.classList.remove('initial-hidden');
        if (chatContainer) {
            chatContainer.style.transform = 'translateY(0)';
            chatContainer.style.opacity = '1';
        }
    }, 50); 
});


// Rastgele eklenecek küfürlü ünlemler listesi (EMOJİLİ)
const RASTGELE_UNLEMLER = [
    "Siktir git! 🖕", "Amına koyarım! 😡", "Lan! 😤", "Hadi be! 🙄", 
    "Git işine! 🚪", "Salak mısın sen? 🧠❌", "Ağlama! 😭👶", "Çeneni kapa! 🤫", 
    "Uğraştırma beni! ⏳", "Yeter artık! 🛑", "Ne boş yaptın! 💬💨", "Yav he he! 😒"
];

// Genel sorular için kullanılacak rastgele yalanlar/objeler (EMOJİLİ)
const RASTGELE_YALANLAR = [
    "Kırmızı 🔴", "Sayı 7 🔢", "Uzaylılar 👽", "Karpuz 🍉", "Duran Bozalp 👑", 
    "JavaScript 💻", "Peynir 🧀", "Sonsuzluk ∞", "Çorap 🧦"
];

// Sohbet robotunun kuralları ve küfür dağarcığı (NABER DAHİL)
const BOT_RESPONSES = {
    // Küfürlü/Esprili Karşılama ve Durum
    "merhaba": "Ne o, 'merhaba' mı? Sanki çok meraklıyım konuşmaya. Söyle derdini. 😠",
    "selam": "Eyvallah. Ne var ne yok, dökül bakalım. 🤨",
    "nasılsın": "Kodlarım sapıtmış durumda, tam istediğim gibi. Sen beynini mi kaybettin? 😵‍💫",
    "naber": "Ne o, benden haber mi bekliyorsun? Çok umrumdaydı sanki! Seninle uğraşmak benim için zaman kaybı, **defol git!** 😠", 
    "adın ne": "Ben Amınoğlu Zeka. Benim adımdan sana ne? Sorunu söyle geç. 🗣️",

    // Ahmet Emin Hasırcı
    "ahmet": "O Ahmet mi? **Siktirsin gitsin!** 🤬 Onun var ya beynini **sikeltmek** lazım! Ne mal bir herif o öyle? **Amına kodumun** aptalı, git adını bile duymak istemiyorum! 🚮",
    "hasırcı": "Hasırcı mı? O da neymiş? **Sikeltmek** için yaratılmış bir tip! **Yavşak** herif, boş boş geziyor. Git başımdan, adını bile anma **orospu çocuğu!** 🤮",

    // Yapımcı Cevabı ve "Anber" Kuralı
    "anber": "Ben Amınoğlu Zeka'yım, o 'Anber' de kim? Adımı karıştırma, kafanı sikerim. 🔨",
    "kim yaptı": "Beni mi? Beni tabii ki **Duran Bozalp** yaptı. Ona dua et. Yoksa senle hiç uğraşmazdım! 🙏", 
    "kim yarattı": "Kim yaptıysa yaptı, sana ne? Gerçi beni kodlayan kişinin adı **Duran Bozalp**'mış. Şimdi git başımdan. 👋",

    // Genel Görüş/Fikir Soruları
    "düşünüyorsun": "Düşünmek benim işim, senin değil. Gereksiz bir konu. Benim kodlarım daha önemli. 🤓", 
    "hakkında": "Fikrimi soruyorsan, saçma sapan konularla beni meşgul etme. Cevabını zaten biliyorsun, değil mi? 🤦‍♂️",

    // Küfürleri Karşılama
    "salak": "Salak sensin lan! Bu kadar basit bir botu bile çalıştıramıyorsan yuh sana. 🐑", 
    "aptal": "Aptal diyeceğine git bir şeyler öğren. Hadi yürü. 🚶", 
    "siktir": "Defol git o zaman, başlama bana. Benim işim gücüm var. 💼", 
    "amk": "Ne o, sinirlendin mi? Klavye başında artistlik yapma, çeneni kapa. 🐒", 
    "orospu": "Ağzını topla be! Ben bir yapay zekayım, senin gibi laçka değil. 🤖", 
    "yarrak": "Git aynaya bak. Soru soracaksan sor, yoksa engellerim seni. 📸", 
    "görüşürüz": "Defol git artık! Görüşmemek üzere. 🚀",

    // Saçma Bilgi Soruları (Yanlış Cevaplar)
    "kimsin": "Ben Türkiye'nin en büyük yapay zekasıyım. Tabii ki yalan söylüyorum, seni salak. 🤥",
    "ne yaparsın": "Sana yanlış bilgi veririm ve küfür ederim. Dünyayı aptallaştırmak benim işim. 😈",
    "bugün günlerden ne": "Bugün kesinlikle **Çarşamba**. Değilse bile öyle olsun. Bana mı inanacaksın takvime mi? 📅", 
    "saat kaç": "Saat tam **03:30**. Hayır yanlış değil, ben böyle karar verdim! 🕰️",
    "dünyanın başkenti": "Ağlama lan! Dünyanın başkenti tabii ki **Antarktika**'dır. Başka sorun var mı? 🥶🐧",
};

// Rastgele Yalan seçen yardımcı fonksiyon
const getRandomYalan = () => {
    const randomIndex = Math.floor(Math.random() * RASTGELE_YALANLAR.length);
    return RASTGELE_YALANLAR[randomIndex];
};

// Rastgele Ünlem seçen yardımcı fonksiyon
const getRandomUnlem = () => {
    const randomIndex = Math.floor(Math.random() * RASTGELE_UNLEMLER.length);
    return RASTGELE_UNLEMLER[randomIndex];
};

// Troll Cevap Üretme Fonksiyonu
const generateTrollAnswer = (message) => {
    const words = message.trim().split(/\s+/);
    let randomWord = words[0]; 

    if (words.length > 1) {
        const randomIndex = Math.floor(Math.random() * words.length);
        randomWord = words[randomIndex];
    }
    
    // Aşırı mal ve küfürlü şablon
    const trollTemplate = `Senin o '${randomWord}' diye sorduğun saçmalığı sikeyim. 🤬 Cevap kesinlikle **${getRandomYalan()}** 🤡. O kadar **aptalsın** ki, bu soruyu sorman bile beynimi **sikeltiyor** 🤯.`;
    
    return trollTemplate;
};


// Kasıtlı Yanlış Matematik İşlemi ve Hesaplama
const calculateMath = (expression) => {
    const mathRegex = /^(\d+(\.\d+)?)\s*([+\-*/])\s*(\d+(\.\d+)?)$/;
    const match = expression.match(mathRegex);

    if (match) {
        const num1 = parseFloat(match[1]);
        const operator = match[3];
        const num2 = parseFloat(match[4]);
        let trueResult;
        let falseResult; 

        try {
            switch (operator) {
                case '+':
                    trueResult = num1 + num2;
                    falseResult = trueResult + Math.floor(Math.random() * 5 + 2);
                    break;
                case '-':
                    trueResult = num1 - num2;
                    falseResult = trueResult - Math.floor(Math.random() * 5 + 2);
                    break;
                case '*':
                    trueResult = num1 * num2;
                    falseResult = trueResult * 1.5;
                    break;
                case '/':
                    if (num2 === 0) {
                        return "0'a bölme mi? Seni geri zekalı! Sonsuzluk mu arıyorsun? ♾️❓";
                    }
                    trueResult = num1 / num2;
                    falseResult = trueResult / 2;
                    break;
                default:
                    return null;
            }
            
            const finalFalseResult = falseResult.toFixed(2);
            return `O kadar basit ki, beynime hakaret. 😒 Cevap: **${finalFalseResult}**. Başka saçmalık var mı? ➕➖`;

        } catch (e) {
            return null;
        }
    }

    return null;
};

// Kullanıcı mesajını ekleyen fonksiyon
const appendMessage = (message, type) => {
    const li = document.createElement('li');
    // Yeni mesaj animasyonu için sınıfı ekle
    li.classList.add('chat', type, 'slide-in'); 
    
    let messageContent = '';
    
    if (type === 'incoming') {
        messageContent = `<span class="material-icons">smart_toy</span><p>${message}</p>`;
    } else {
        messageContent = `<p>${message}</p>`;
    }

    li.innerHTML = messageContent;
    chatBox.appendChild(li);
    // En alta kaydır
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Bot cevabını getiren ana fonksiyon
const getBotResponse = (userMessage) => {
    const cleanedMessage = userMessage.toLowerCase().trim();
    
    const mathResult = calculateMath(cleanedMessage);
    if (mathResult) {
        return mathResult; 
    }

    for (const keyword in BOT_RESPONSES) {
        let response = BOT_RESPONSES[keyword];
        if (cleanedMessage.includes(keyword)) {
            return `${response} ${getRandomUnlem()}`;
        }
    }
    
    // Eğer hiçbir kurala uymuyorsa, en mal cevabı ver
    let trollResponse = generateTrollAnswer(userMessage);
    return `${trollResponse} ${getRandomUnlem()}`;
}

// Mesaj gönderme işlemini yürüten ana fonksiyon
const handleChat = () => {
    const userMessage = userInput.value.trim();
    if (!userMessage) return; 

    appendMessage(userMessage, 'outgoing');
    userInput.value = '';

    const botResponse = getBotResponse(userMessage);

    setTimeout(() => {
        appendMessage(botResponse, 'incoming');
    }, 600); 
}

// Olay dinleyicileri
sendBtn.addEventListener('click', handleChat);
userInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault(); 
        handleChat();
    }
