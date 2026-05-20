const memoriesData = [
    {
        id: 1,
        title: "✨ ну тот бот ты удалила  ✨",
        description: "Тот самый день, когда мир заиграл новыми красками. Мы смеялись до утра, и я понял — это судьба.",
        category: "start",
        image: "https://placehold.co/400x300/2a1a3a/ff88cc?text=❤️+Наша+встреча+❤️",
        extra: "1 мая 2026 — начало бесконечной истории."
    },
    {
        id: 2,
        title: "🎮 Совместный стрим",
        description: "Наши игровые вечера стали ритуалом. Даже на расстоянии мы лучшая команда!",
        category: "projects",
        image: "тт.jpg",
        extra: "Общий рекорд: 15 побед подряд 😎"
    },
    {
        id: 3,
        title: "🌙 Ночь в обнимку (Rive)",
        description: "Мы включили камеры и смотрели один фильм, засыпая под его звуки. Безумно романтично.",
        category: "moments",
        image: "фильм.jpg",
        extra: "Фильм 'психиатрическая больница конджиами' — навсегда наш."
    },
    {
        id: 4,
        title: "💌 Твоё первое письмо",
        description: "Ты прислала мне подарок с рисунком мишкой. Храню в самом сердце.",
        category: "start",
        image: "подарок.jpg",
        extra: "Слова 'люблю тебя' до сих пор греют."
    },
    {
        id: 5,
        title: "🤝 Код любви",
        description: "твои шутки сосал всегда будут напоминать нам р тои то что мы пара.",
        category: "projects",
        image: "пранк.jpg",
        extra: " бесконечная любовь ❤️"
    },
    {
        id: 6,
        title: "🎂 Твой ДР",
        description: " Я не когда и не кому не дорил поларки, а тебе буду дорить потому что ты изменила меня, спасибо тебе за всё ❤️",
        category: "moments",
        image: "др.jpg",
        extra: " я люблю тебя ❤️."
    }
];

// ---------- 2. ОБРАТНЫЙ ОТСЧЕТ (дата начала отношений - измени под себя) ----------
// Установи дату начала ваших отношений (год, месяц-1, день)
const startDate = new Date(2023, 8, 5); // 5 сентября 2023 (месяц 8 = сентябрь)
function updateCountdown() {
    const now = new Date();
    const diffMs = now - startDate;
    if (diffMs < 0) return;
    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    
    document.getElementById('daysCount').innerText = days;
    document.getElementById('hoursCount').innerText = hours;
    document.getElementById('minutesCount').innerText = minutes;
    document.getElementById('secondsCount').innerText = seconds;
}
setInterval(updateCountdown, 1000);
updateCountdown();

// ---------- 3. ГЕНЕРАЦИЯ СЕТКИ ПАМЯТИ (фильтры, модалки) ----------
let currentFilter = "all";
const memoriesGrid = document.getElementById('memoriesGrid');
const filterBtns = document.querySelectorAll('.filter-btn');

function renderMemories() {
    let filtered = memoriesData;
    if (currentFilter !== "all") {
        filtered = memoriesData.filter(m => m.category === currentFilter);
    }
    if (memoriesGrid) {
        memoriesGrid.innerHTML = filtered.map(mem => `
            <div class="memory-card" data-id="${mem.id}">
                <img class="memory-img" src="${mem.image}" alt="${mem.title}" loading="lazy" onerror="this.src='https://placehold.co/400x300/2a1a3a/ff88cc?text=❤️+Фото+❤️'">
                <span class="memory-category">${mem.category === 'start' ? '🌱 Начало' : mem.category === 'projects' ? '🌟 Проекты' : '💎 Моменты'}</span>
                <h3 class="memory-title">${mem.title}</h3>
                <p style="font-size:0.9rem; opacity:0.9;">${mem.description.substring(0, 70)}...</p>
            </div>
        `).join('');
        // вешаем обработчики на карточки
        document.querySelectorAll('.memory-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const id = parseInt(card.dataset.id);
                const memory = memoriesData.find(m => m.id === id);
                if (memory) showModal(memory);
            });
        });
    }
}

// модальное окно
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalExtra = document.querySelector('.modal-extra');
const closeModalSpan = document.querySelector('.close-modal');

function showModal(memory) {
    modalTitle.innerText = memory.title;
    modalDesc.innerText = memory.description;
    modalExtra.innerHTML = `<div style="margin-top:1rem; border-top:1px solid rgba(255,255,255,0.2); padding-top:1rem;"><span style="color:#ff8cbf;">✨ ${memory.extra || "Дорогой сердцу момент"} ✨</span></div>`;
    modal.style.display = 'flex';
}

closeModalSpan.onclick = () => modal.style.display = 'none';
window.onclick = (e) => { if(e.target === modal) modal.style.display = 'none'; };

// фильтры
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderMemories();
    });
});

renderMemories();

// ---------- 4. САЛЮТ + ВИДЕО ПОДАРОК ----------
const unlockBtn = document.getElementById('unlockGiftBtn');
const giftIntro = document.getElementById('giftIntro');
const videoWrapper = document.getElementById('videoWrapper');
const videoElem = document.getElementById('birthdayVideo');
const ctaMsgBtn = document.getElementById('messageBtn');

function launchFireworks() {
    // 30 частиц салюта
    for(let i = 0; i < 80; i++) {
        const fire = document.createElement('div');
        fire.classList.add('firework');
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight * 0.6 + window.innerHeight * 0.2;
        fire.style.left = `${x}px`;
        fire.style.top = `${y}px`;
        document.body.appendChild(fire);
        setTimeout(() => fire.remove(), 800);
    }
    // дополнительный эффект неона
    document.body.style.transition = '0.2s';
    document.body.style.backgroundColor = '#100b2b';
    setTimeout(() => document.body.style.backgroundColor = '', 400);
}

unlockBtn.addEventListener('click', () => {
    // запускаем салют
    launchFireworks();
    // скрываем интро
    giftIntro.classList.add('hidden');
    // показываем видео
    videoWrapper.classList.remove('hidden');
    // пробуем автоматически запустить видео (но браузер может блокировать, пользователь нажмет play)
    videoElem.play().catch(e => console.log("Автовоспроизведение заблокировано, нажми на видео"));
    // дополнительное свечение
    const giftContainer = document.querySelector('.gift-container');
    giftContainer.style.boxShadow = '0 0 30px #ff4d8c';
});

// кнопка "Напиши мне"
ctaMsgBtn.addEventListener('click', () => {
    // красивое предложение написать в соцсети/телеграм
    const userAgent = navigator.userAgent;
    // подставьте свои контакты!
    const message = encodeURIComponent("Любимый, я посмотрела видео! Спасибо, это невероятно трогательно ❤️");
    // ссылка на Telegram или WhatsApp (замените ссылку)
   const tgLink = `https://t.me/HEGR_67_67?text=${message}`; // Укажи свой юзернейм
    const waLink = `https://wa.me/?text=${message}`;
    // просто открываем красивое оповещение и предлагаем выбор
    if(confirm('Хочешь написать мне в Telegram? Нажми ОК, чтобы открыть чат (или напиши мне в любом мессенджере 💌)')) {
        window.open(tgLink, '_blank');
    } else {
        alert('Ты можешь написать мне где угодно. Я всегда рядом. С днём рождения, родная! 💖');
    }
});

// ---------- 5. ЭФФЕКТ ПАДАЮЩИХ НЕОНОВЫХ СЕРДЕЦ (CANVAS) ----------
const canvas = document.getElementById('romanticCanvas');
let ctx = canvas.getContext('2d');
let hearts = [];
let animationId = null;
let canvasWidth, canvasHeight;

function resizeCanvas() {
    canvasWidth = window.innerWidth;
    canvasHeight = window.innerHeight;
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
}
window.addEventListener('resize', () => {
    resizeCanvas();
    initHearts(180);
});
class HeartParticle {
    constructor(x, y, size, speedX, speedY, opacity, color) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.speedX = speedX;
        this.speedY = speedY;
        this.opacity = opacity;
        this.color = color;
    }
    draw() {
        if(!ctx) return;
        ctx.save();
        ctx.shadowBlur = 12;
        ctx.shadowColor = this.color;
        ctx.font = `${this.size}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = this.color;
        ctx.fillText("❤️", this.x, this.y);
        ctx.restore();
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.y > canvasHeight + 50) {
            this.y = -20;
            this.x = Math.random() * canvasWidth;
        }
        if (this.x > canvasWidth + 30) this.x = -30;
        if (this.x < -30) this.x = canvasWidth + 30;
        this.draw();
    }
}
function initHearts(count) {
    hearts = [];
    for(let i=0; i<count; i++) {
        const size = 18 + Math.random() * 20;
        const x = Math.random() * canvasWidth;
        const y = Math.random() * canvasHeight;
        const speedX = (Math.random() - 0.5) * 0.4;
        const speedY = 0.5 + Math.random() * 1.2;
        const opacity = 0.3 + Math.random() * 0.5;
        const colors = ['#ff4d8c', '#ff9fcc', '#c27eff', '#ff6aa0'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        hearts.push(new HeartParticle(x, y, size, speedX, speedY, opacity, color));
    }
}
function animateHearts() {
    if(!ctx) return;
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    hearts.forEach(heart => heart.update());
    animationId = requestAnimationFrame(animateHearts);
}
function startCanvasAnimation() {
    resizeCanvas();
    initHearts(140);
    animateHearts();
}
startCanvasAnimation();