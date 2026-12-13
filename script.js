// ==========================================
// WEBSTUDIO — MAIN SCRIPT
// ==========================================


// Возвращаем страницу наверх после обновления
if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

window.scrollTo(0, 0);


// ==========================================
// АНИМАЦИЯ ПОЯВЛЕНИЯ ЭЛЕМЕНТОВ
// ==========================================

const sections = document.querySelectorAll(
    ".service-card, .price-card, .portfolio"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, {
        threshold: 0.15
    });

    sections.forEach((section) => {
        section.classList.add("reveal");
        observer.observe(section);
    });
} else {
    sections.forEach((section) => {
        section.classList.add("visible");
    });
}


// ==========================================
// ПЛАВНАЯ ПРОКРУТКА
// ==========================================


// ==========================================
// ==========================================
// SMOOTH SCROLL + ROCKET ANIMATION
// ==========================================

const rocket = document.createElement("div");
rocket.className = "project-rocket";

rocket.innerHTML = `
    <div class="rocket-body"></div>
    <div class="rocket-window"></div>
    <div class="rocket-fin left"></div>
    <div class="rocket-fin right"></div>
    <div class="rocket-flame"></div>
`;

document.documentElement.appendChild(rocket);

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    console.log("КНОПКИ НАЙДЕНЫ:", document.querySelectorAll('a[href^="#"]').length);
    link.addEventListener("click", (event) => {
       const href = link.getAttribute("href");

if (href === "#contact") return;
console.log("КЛИК СРАБОТАЛ:", link.textContent.trim());
        if (href === "#") return;

        const target = document.querySelector(href);
console.log("ССЫЛКА:", href);
console.log("НАЙДЕНА СЕКЦИЯ:", target);
console.log("ПОЗИЦИЯ ДО:", window.scrollY);

setTimeout(() => {
    console.log("ПОЗИЦИЯ ПОСЛЕ:", window.scrollY);
}, 1000);
        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        if (href === "#contact") {
            rocket.classList.remove("launch");
            void rocket.offsetWidth;
            rocket.classList.add("launch");
            console.log("РАКЕТА:", rocket);
console.log("ПОЗИЦИЯ:", rocket.getBoundingClientRect());
console.log("АНИМАЦИЯ:", getComputedStyle(rocket).animationName);
        }
    });
});


// ==========================================
// CINEMATIC SCROLL EFFECT
// ==========================================

let scrollTimer;

window.addEventListener("scroll", () => {
    document.body.classList.add("is-scrolling");

    clearTimeout(scrollTimer);

    scrollTimer = setTimeout(() => {
        document.body.classList.remove("is-scrolling");
    }, 400);

}, { passive: true });


// ==========================================
// SCROLL PROGRESS
// ==========================================

const progressBar = document.querySelector(".scroll-progress");

function updateScrollProgress() {
    if (!progressBar) return;

    const scrollTop = window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    progressBar.style.width = progress + "%";
}

window.addEventListener("scroll", updateScrollProgress);
window.addEventListener("resize", updateScrollProgress);

updateScrollProgress();


// ==========================================
// INTERACTIVE MOUSE GLOW
// ==========================================

const mouseGlow = document.querySelector(".mouse-glow");

if (mouseGlow) {
    document.addEventListener("mousemove", (event) => {
        mouseGlow.style.left = event.clientX + "px";
        mouseGlow.style.top = event.clientY + "px";
        mouseGlow.style.opacity = "1";
    });

    document.addEventListener("mouseleave", () => {
        mouseGlow.style.opacity = "0";
    });
}


// ==========================================
// WEBSTUDIO MINI GAME
// ==========================================

(() => {
    const canvas = document.getElementById("dino-game");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    const scoreElement = document.getElementById("game-score");
    const bestElement = document.getElementById("game-best");
    const message = document.getElementById("game-message");

    const ground = 245;

    let dino = {
        x: 90,
        y: ground - 55,
        width: 48,
        height: 55,
        velocity: 0,
        jumping: false
    };

    let obstacles = [];
    let coins = [];
    let score = 0;

    let best = 0;

    try {
        best = Number(localStorage.getItem("webstudioDinoBest")) || 0;
    } catch (error) {
        best = 0;
    }

    let speed = 5;
    let frame = 0;
    let running = false;

    if (bestElement) {
        bestElement.textContent = best;
    }

    function drawDino() {
        const bob = running && !dino.jumping
            ? Math.sin(frame * 0.25) * 2
            : 0;

        const x = dino.x;
        const y = dino.y + bob;

        // Хвост
        ctx.fillStyle = "#48d65a";

        ctx.beginPath();
        ctx.moveTo(x + 5, y + 34);
        ctx.lineTo(x - 13, y + 25);
        ctx.lineTo(x + 5, y + 43);
        ctx.fill();

        // Тело
        ctx.fillStyle = "#48d65a";

        ctx.beginPath();
        ctx.roundRect(x, y + 17, 38, 35, 12);
        ctx.fill();

        // Голова
        ctx.beginPath();
        ctx.arc(x + 29, y + 15, 20, 0, Math.PI * 2);
        ctx.fill();

        // Худи
        ctx.fillStyle = "#202020";

        ctx.beginPath();
        ctx.roundRect(x + 3, y + 30, 34, 20, 7);
        ctx.fill();

        // Символ кода
        ctx.fillStyle = "#fff";
        ctx.font = "bold 11px Arial";
        ctx.fillText("</>", x + 10, y + 44);

        // Наушники
        ctx.strokeStyle = "#222";
        ctx.lineWidth = 6;

        ctx.beginPath();
        ctx.arc(x + 29, y + 12, 17, Math.PI, 0);
        ctx.stroke();

        ctx.fillStyle = "#222";

        ctx.beginPath();
        ctx.arc(x + 13, y + 13, 6, 0, Math.PI * 2);
        ctx.arc(x + 45, y + 13, 6, 0, Math.PI * 2);
        ctx.fill();

        // Глаз
        ctx.fillStyle = "#111";

        ctx.beginPath();
        ctx.arc(x + 36, y + 12, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // Очки
        ctx.strokeStyle = "#111";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 29, y + 7, 13, 10);

        // Ноги
        ctx.strokeStyle = "#48d65a";
        ctx.lineWidth = 7;
        ctx.lineCap = "round";

        ctx.beginPath();

        const legMove = running && !dino.jumping
            ? Math.sin(frame * 0.35) * 8
            : 0;

        ctx.moveTo(x + 12, y + 48);
        ctx.lineTo(x + 10 + legMove, y + 56);

        ctx.moveTo(x + 30, y + 48);
        ctx.lineTo(x + 30 - legMove, y + 56);

        ctx.stroke();
    }

    function drawScene() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Сетка на фоне
        ctx.strokeStyle = "#202020";
        ctx.lineWidth = 1;

        for (let x = 0; x < canvas.width; x += 40) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, ground);
            ctx.stroke();
        }

        // Земля
        ctx.fillStyle = "#aaa";
        ctx.fillRect(0, ground, canvas.width, 2);

        ctx.fillStyle = "#777";

        for (let x = 0; x < canvas.width; x += 45) {
            ctx.fillRect(x, ground + 12, 20, 2);
        }

        // Звёзды
        coins.forEach((coin) => {
            ctx.fillStyle = "#ffc83d";

            ctx.beginPath();
            ctx.arc(coin.x, coin.y, 9, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#fff1a8";
            ctx.font = "bold 12px Arial";
            ctx.fillText("★", coin.x - 5, coin.y + 4);
        });

        // Препятствия
        obstacles.forEach((obstacle) => {
            ctx.fillStyle = "#aaa";

            ctx.fillRect(
                obstacle.x,
                ground - obstacle.height,
                obstacle.width,
                obstacle.height
            );

            ctx.fillStyle = "#333";

            ctx.fillRect(
                obstacle.x + 5,
                ground - obstacle.height + 5,
                obstacle.width - 10,
                obstacle.height - 5
            );

            ctx.fillStyle = "#fff";
            ctx.font = "bold 13px Arial";

            ctx.fillText(
                "!",
                obstacle.x + 10,
                ground - obstacle.height + 19
            );
        });

        drawDino();
    }

    function jump() {
        if (!running) {
            startGame();
            return;
        }

        if (!dino.jumping) {
            dino.velocity = -12;
            dino.jumping = true;
        }
    }

    function startGame() {
        obstacles = [];
        coins = [];

        score = 0;
        speed = 5;
        frame = 0;

        dino.y = ground - dino.height;
        dino.velocity = 0;
        dino.jumping = false;

        running = true;

        if (message) {
            message.textContent = "Прыгай и собирай звёзды!";
        }

        if (scoreElement) {
            scoreElement.textContent = "0";
        }

        requestAnimationFrame(gameLoop);
    }

    function gameOver() {
        running = false;

        if (score > best) {
            best = score;

            try {
                localStorage.setItem("webstudioDinoBest", best);
            } catch (error) {
                // Игра продолжит работать без сохранения рекорда
            }

            if (bestElement) {
                bestElement.textContent = best;
            }
        }

        if (message) {
            message.textContent =
                "Игра окончена! Нажми мышкой, чтобы попробовать снова.";
        }
    }

    function gameLoop() {
        if (!running) return;

        frame++;

        // Физика прыжка
        dino.y += dino.velocity;
        dino.velocity += 0.6;

        if (dino.y >= ground - dino.height) {
            dino.y = ground - dino.height;
            dino.velocity = 0;
            dino.jumping = false;
        }

        // Создание препятствий
        if (frame % 95 === 0) {
            obstacles.push({
                x: canvas.width,
                width: 24,
                height: 25 + Math.random() * 20
            });
        }

        // Создание звёзд
        if (frame % 130 === 0) {
            coins.push({
                x: canvas.width,
                y: ground - 75 - Math.random() * 65
            });
        }

        // Движение объектов
        obstacles.forEach((obstacle) => {
            obstacle.x -= speed;
        });

        coins.forEach((coin) => {
            coin.x -= speed;
        });

        obstacles = obstacles.filter((item) => item.x > -40);
        coins = coins.filter((item) => item.x > -20);

        // Проверка столкновений
        for (const obstacle of obstacles) {
            if (
                dino.x + 35 > obstacle.x &&
                dino.x + 8 < obstacle.x + obstacle.width &&
                dino.y + 50 > ground - obstacle.height
            ) {
                gameOver();
                drawScene();
                return;
            }
        }

        // Сбор звёзд
        coins = coins.filter((coin) => {
            const collected =
                Math.abs(coin.x - (dino.x + 25)) < 22 &&
                Math.abs(coin.y - (dino.y + 25)) < 25;

            if (collected) {
                score += 10;
            }

            return !collected;
        });

        score++;
        speed += 0.001;

        if (scoreElement) {
            scoreElement.textContent = score;
        }

        drawScene();

        requestAnimationFrame(gameLoop);
    }

    canvas.addEventListener("mousedown", (event) => {
        event.preventDefault();
        jump();
    });

    canvas.addEventListener("contextmenu", (event) => {
        event.preventDefault();
    });

    drawScene();

})();


// ==========================================
// STYLE SHOWCASE SWITCHER
// ==========================================

const styleButtons = document.querySelectorAll(".style-option");

const stylePreview = document.getElementById("style-preview");
const previewLogo = document.getElementById("preview-logo");
const previewLabel = document.getElementById("preview-label");
const previewTitle = document.getElementById("preview-title");
const previewText = document.getElementById("preview-text");

const styles = {
    minimal: {
        logo: "STUDIO.",
        label: "LESS IS MORE",
        title: "Простота —<br>это искусство.",
        text: "Чистый дизайн. Сильная идея. Ничего лишнего."
    },

    dark: {
        logo: "NOIR®",
        label: "BEYOND THE ORDINARY",
        title: "Создано,<br>чтобы выделяться.",
        text: "Глубокий чёрный. Серебряные детали. Сильный характер."
    },

    creative: {
        logo: "COLORLAB✳",
        label: "THINK DIFFERENT",
        title: "Больше цвета.<br>Больше идей.",
        text: "Смелые решения для тех, кто не боится быть заметным."
    }
};

styleButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedStyle = button.dataset.style;
        const content = styles[selectedStyle];

        if (!content || !stylePreview) return;

        styleButtons.forEach((item) => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        stylePreview.classList.remove(
            "minimal",
            "dark",
            "creative"
        );

        stylePreview.classList.add(selectedStyle);

        if (previewLogo) {
            previewLogo.textContent = content.logo;
        }

        if (previewLabel) {
            previewLabel.textContent = content.label;
        }

        if (previewTitle) {
            previewTitle.innerHTML = content.title;
        }

        if (previewText) {
            previewText.textContent = content.text;
        }
    });
});


// ==========================================
// LAMP THEME SWITCH
// ==========================================

const lampSwitch = document.getElementById("lamp-switch");
const lampPull = document.getElementById("lamp-pull");

if (lampSwitch && lampPull) {
    lampPull.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");

        lampSwitch.classList.remove("is-pulled");

        void lampSwitch.offsetWidth;

        lampSwitch.classList.add("is-pulled");

        setTimeout(() => {
            lampSwitch.classList.remove("is-pulled");
        }, 400);
    });
}


// ==========================================
// HERO TEXT ANIMATION
// ==========================================

const changingText = document.querySelector(".changing-text");

if (changingText) {
    const phrases = [
        "образ вашего бизнеса.",
        "сайты, которые продают.",
        "цифровые решения с характером.",
        "впечатление, которое остаётся."
    ];

    let phraseIndex = 0;

    setInterval(() => {
        changingText.classList.add("is-changing");

        setTimeout(() => {
            phraseIndex = (phraseIndex + 1) % phrases.length;

            changingText.textContent = phrases[phraseIndex];

            changingText.classList.remove("is-changing");

        }, 350);

    }, 3000);
}


// ==========================================
// LIVE WEBSITE PREVIEW
// ==========================================

const mockupTabs = document.querySelectorAll(".mockup-tab");

const mockupPhoto = document.getElementById("mockup-photo");

const mockupProjects = {

    barber: {
        logo: "ART'BARBER.",
        links: "УСЛУГИ　 МАСТЕРА　 КОНТАКТЫ",
        tag: "MEN'S GROOMING",
        title: "ТВОЙ СТИЛЬ.<br><em>ТВОИ ПРАВИЛА.</em>",
        description: "Место, где создают характер.",
        button: "ЗАПИСАТЬСЯ ↗",
        category: "BARBER STUDIO",

        photo: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=85",

        theme: "barber"
    },

    restaurant: {
        logo: "LA TAVOLA.",
        links: "МЕНЮ　 О НАС　 БРОНЬ",
        tag: "ITALIAN RESTAURANT",
        title: "ВКУС,<br><em>КОТОРЫЙ ПОМНЯТ.</em>",
        description: "Итальянская кухня. Атмосфера вечера.",
        button: "НАШЕ МЕНЮ ↗",
        category: "RESTAURANT",

        photo: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85",

        theme: "restaurant"
    },

    creative: {
        logo: "FORM®",
        links: "ПРОЕКТЫ　 ИДЕИ　 КОНТАКТ",
        tag: "CREATIVE DIGITAL",
        title: "ИДЕИ СТАНОВЯТСЯ<br><em>РЕАЛЬНОСТЬЮ.</em>",
        description: "Создаём цифровой опыт без границ.",
        button: "СМОТРЕТЬ РАБОТЫ ↗",
        category: "CREATIVE STUDIO",

        photo: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85",

        theme: "creative"
    }

};


function showMockupProject(projectName, animate = false) {

    const project = mockupProjects[projectName];

    if (!project || !mockupPhoto) return;


    // Обновление фотографии
    const updatePhoto = () => {

        mockupPhoto.style.backgroundImage =
            `url("${project.photo}")`;

        mockupPhoto.dataset.theme = project.theme;

        const content = mockupPhoto.querySelector(
            ".mockup-photo-content"
        );

        if (content) {
            content.style.animation = "none";

            void content.offsetWidth;

            content.style.animation = "";
        }

    };


    // Анимация смены проекта
    if (animate) {

        mockupPhoto.classList.add("changing");

        setTimeout(() => {

            updatePhoto();

            mockupPhoto.classList.remove("changing");

        }, 250);

    } else {

        updatePhoto();

    }


    // Обновление текстовых элементов
    const elements = {

        "mockup-logo": project.logo,

        "mockup-nav-links": project.links,

        "mockup-tag": project.tag,

        "mockup-description": project.description,

        "mockup-button": project.button,

        "mockup-category": project.category

    };


    Object.entries(elements).forEach(([id, value]) => {

        const element = document.getElementById(id);

        if (element) {
            element.textContent = value;
        }

    });


    // Обновление заголовка
    const title = document.getElementById("mockup-title");

    if (title) {
        title.innerHTML = project.title;
    }

}


// Обработчики кнопок проектов
mockupTabs.forEach((tab) => {

    tab.addEventListener("click", () => {

        const projectName = tab.dataset.project;

        if (!mockupProjects[projectName]) return;


        mockupTabs.forEach((item) => {
            item.classList.remove("active");
        });

        tab.classList.add("active");


        showMockupProject(projectName, true);

    });

});


// Загружаем первый проект при открытии страницы
showMockupProject("barber");
// QUANTUM TRANSITION
// GOLDEN CINEMATIC TRANSITION
const quantumOverlay = document.createElement("div");
quantumOverlay.className = "quantum-overlay";
document.body.appendChild(quantumOverlay);

document.querySelectorAll('a[href="#contact"]').forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        if (link.dataset.transitionRunning === "true") return;
        link.dataset.transitionRunning = "true";

        quantumOverlay.classList.remove("active");
        void quantumOverlay.offsetWidth;
        quantumOverlay.classList.add("active");

        setTimeout(() => {
            document.querySelector("#contact")?.scrollIntoView({
                behavior: "instant",
                block: "start"
            });
        }, 650);

        setTimeout(() => {
            quantumOverlay.classList.remove("active");
            link.dataset.transitionRunning = "false";
        },1800);
    });
});// =================================
// 3D PROJECT CARD INTERACTION
// =================================

document.querySelectorAll(".project-card").forEach(card => {
    card.addEventListener("mousemove", event => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        card.style.transform =
            `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform =
            "perspective(1200px) rotateX(0) rotateY(0) scale3d(1, 1, 1)";
    });
});// =================================
// 3D PRICING CARD INTERACTION
// =================================

document.querySelectorAll(
    ".pricing-card, .price-card, .tariff-card"
).forEach(card => {
    card.addEventListener("mousemove", event => {
        const rect = card.getBoundingClientRect();

        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -7;
        const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 7;

        card.style.transform =
            `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.025)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "";
    });
});// =================================
// DYNAMIC SILVER LIGHT REFLECTION
// =================================

document.querySelectorAll(
    ".project-card, .pricing-card, .price-card, .tariff-card"
).forEach(card => {
    card.addEventListener("mousemove", event => {
        const rect = card.getBoundingClientRect();

        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;

        card.style.setProperty("--light-x", `${x}%`);
        card.style.setProperty("--light-y", `${y}%`);
    });

    card.addEventListener("mouseleave", () => {
        card.style.setProperty("--light-x", "50%");
        card.style.setProperty("--light-y", "50%");
    });
});// =================================
// WEBSTUDIO — DESKTOP PRELOADER
const preloader = document.getElementById("preloader");

if (preloader) {
    setTimeout(() => {
        preloader.classList.add("hide");

        setTimeout(() => {
            preloader.remove();
        }, 1100);

    }, 2700);
}


/* =====================================
   WEBSTUDIO — CHROME SPHERE PHYSICS
   Bounce + Squash & Stretch
===================================== */

(() => {
    const scene = document.getElementById("hero-3d-scene");
    const sphere = scene?.querySelector(".core-orb");
    const hint = document.getElementById("sphere-hint");

    if (!scene || !sphere || !hint) {
        console.warn("WEBSTUDIO: sphere elements not found");
        return;
    }

    let running = false;
    let animationFrame = null;

    // Деформация шара при столкновении
function squishBall(direction) {
    sphere.classList.remove(
        "hit-side", "hit-vertical",
        "hit-left", "hit-right", "hit-top", "hit-bottom"
    );

    void sphere.offsetWidth;
    sphere.classList.add("hit-" + direction);
}

    function launchSphere() {
        if (running) return;

        running = true;
        hint.classList.add("hidden");

        const sceneRect = scene.getBoundingClientRect();
        const sphereRect = sphere.getBoundingClientRect();

        // Положение шара внутри сцены
        const offsetX = sphereRect.left - sceneRect.left;
        const offsetY = sphereRect.top - sceneRect.top;

        const width = sphereRect.width;
        const height = sphereRect.height;

        // Начальная позиция шара
        let x = sphereRect.left;
        let y = sphereRect.top;

        // Начальная скорость
        let vx = (Math.random() > 0.5 ? 1 : -1) * 13;
        let vy = -23;

        const gravity = 0.38;
        const bounce = 0.91;
        const friction = 0.995;

        const startTime = performance.now();
        let lastTime = startTime;

        // Переводим сцену в режим движения по экрану
        scene.classList.add("is-bouncing");
        scene.style.width = sceneRect.width + "px";
        scene.style.height = sceneRect.height + "px";
        scene.style.left = (x - offsetX) + "px";
        scene.style.top = (y - offsetY) + "px";
        scene.style.right = "auto";
        scene.style.transform = "none";

        function animate(now) {
            const dt = Math.min((now - lastTime) / 16.67, 2);
            lastTime = now;

            // Границы экрана именно для самого шара
            const maxX = Math.max(0, window.innerWidth - width);
            const maxY = Math.max(0, window.innerHeight - height);

            // Физика движения
            vx *= Math.pow(friction, dt);
            vy += gravity * dt;

            x += vx * dt;
            y += vy * dt;

          // Левая стена
if (x < 0) {
    x = 0;
    vx = Math.abs(vx) * bounce;
    squishBall("left");
}

// Правая стена
if (x > maxX) {
    x = maxX;
    vx = -Math.abs(vx) * bounce;
    squishBall("right");
}

// Потолок
if (y < 0) {
    y = 0;
    vy = Math.abs(vy) * bounce;
    squishBall("top");
}

// Пол
if (y > maxY) {
    y = maxY;
    vy = -Math.abs(vy) * bounce;
    vx *= 0.96;
    squishBall("bottom");
}

            // Перемещаем всю сцену так,
            // чтобы сам шар находился в координатах x и y
            scene.style.left = (x - offsetX) + "px";
            scene.style.top = (y - offsetY) + "px";

            if (now - startTime < 9000) {
                animationFrame = requestAnimationFrame(animate);
            } else {
                returnToStart();
            }
        }

        // Возвращение в исходное положение
        function returnToStart() {
            const currentX = parseFloat(scene.style.left);
            const currentY = parseFloat(scene.style.top);

            const originalX = sceneRect.left;
            const originalY = sceneRect.top;

            const returnStart = performance.now();
            const duration = 1000;

            function moveBack(now) {
                const progress = Math.min(
                    (now - returnStart) / duration,
                    1
                );

                const ease = 1 - Math.pow(1 - progress, 4);

                scene.style.left =
                    currentX + (originalX - currentX) * ease + "px";

                scene.style.top =
                    currentY + (originalY - currentY) * ease + "px";

                if (progress < 1) {
                    animationFrame = requestAnimationFrame(moveBack);
                } else {
                    finish();
                }
            }

            animationFrame = requestAnimationFrame(moveBack);
        }

        function finish() {
            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }

            scene.classList.remove("is-bouncing");
            scene.style.cssText = "";

            sphere.classList.remove("hit-side", "hit-vertical");

            hint.classList.remove("hidden");

            running = false;
        }

        animationFrame = requestAnimationFrame(animate);
    }

    // Запуск по нажатию на шар или подсказку
    sphere.addEventListener("click", launchSphere);
    hint.addEventListener("click", launchSphere);

    sphere.style.pointerEvents = "auto";
})();
