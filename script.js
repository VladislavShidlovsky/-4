// Функция открытия приглашения
function openInvitation() {
    // 1. Скрываем первый экран
    document.getElementById('welcome-screen').style.display = 'none';
    
    // 2. Показываем блоки приглашения
    document.getElementById('main-content').classList.remove('hidden');
    
    // 3. Запускаем фоновую музыку
    const music = document.getElementById('bg-music');
    music.play().catch(function(error) {
        console.log("Браузер заблокировал автоматический звук. Нажмите на иконку звука в углу.");
    });
}

// Включение/выключение музыки по нажатию кнопки
function toggleMusic() {
    const music = document.getElementById('bg-music');
    const button = document.getElementById('mute-btn');
    
    if (music.paused) {
        music.play();
        button.innerText = "🔊";
    } else {
        music.pause();
        button.innerText = "🔇";
    }
}

// ТАЙМЕР ОБРАТНОГО ОТСЧЕТА (до 21 августа 2026 года, 16:00)
const weddingDate = new Date('August 21, 2026 16:00:00').getTime();

const countdownFunction = setInterval(function() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    // Расчет дней, часов, минут и секунд
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Вывод результатов в соответствующие элементы
    document.getElementById('days').innerText = days < 10 ? '0' + days : days;
    document.getElementById('hours').innerText = hours < 10 ? '0' + hours : hours;
    document.getElementById('minutes').innerText = minutes < 10 ? '0' + minutes : minutes;
    document.getElementById('seconds').innerText = seconds < 10 ? '0' + seconds : seconds;

    // Если дата наступила
    if (distance < 0) {
        clearInterval(countdownFunction);
        document.getElementById('countdown').innerHTML = "<b style='color:#8b0000; font-size: 22px;'>Горько! Пир горой начался! 🎉</b>";
    }
}, 1000);
