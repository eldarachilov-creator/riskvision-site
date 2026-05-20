// Инициализируем аудио
if (!window.bgMusic) {
    window.bgMusic = new Audio('interstellar.mp3');
    window.bgMusic.loop = true;
    window.bgMusic.volume = 0.3; // Громкость 30%
}

// Восстанавливаем позицию трека перед загрузкой интерфейса
const savedTime = sessionStorage.getItem('musicTime');
if (savedTime) {
    window.bgMusic.currentTime = parseFloat(savedTime);
}

// Постоянно сохраняем текущее время трека во время его воспроизведения
window.bgMusic.addEventListener('timeupdate', () => {
    sessionStorage.setItem('musicTime', window.bgMusic.currentTime);
});

document.addEventListener("DOMContentLoaded", () => {
    const musicBtn = document.getElementById('pageMusicToggle');
    const volumeSlider = document.getElementById('pageVolumeSlider');

    // Проверяем, должна ли музыка играть (была ли она включена на прошлой странице)
    const isPlaying = sessionStorage.getItem('musicPlaying') === 'true';

    if (musicBtn) {
        if (isPlaying) {
            // Пытаемся запустить музыку автоматически при переходе
            window.bgMusic.play()
                .then(() => {
                    musicBtn.innerText = '⏸';
                })
                .catch(() => {
                    // Если браузер заблокировал автоплей при переходе, кнопка покажет ▶
                    musicBtn.innerText = '▶';
                    sessionStorage.setItem('musicPlaying', 'false');
                });
        } else {
            musicBtn.innerText = '▶';
        }

        // Логика кнопки Клик (Плей / Пауза)
        musicBtn.addEventListener('click', () => {
            if (window.bgMusic.paused) {
                window.bgMusic.play()
                    .then(() => {
                        musicBtn.innerText = '⏸';
                        sessionStorage.setItem('musicPlaying', 'true');
                    })
                    .catch(err => {
                        console.log("Браузер заблокировал первый запуск.");
                    });
            } else {
                window.bgMusic.pause();
                musicBtn.innerText = '▶';
                sessionStorage.setItem('musicPlaying', 'false');
            }
        });
    }

    // Синхронизация ползунка громкости
    if (volumeSlider) {
        volumeSlider.value = window.bgMusic.volume;
        volumeSlider.addEventListener('input', (e) => {
            window.bgMusic.volume = e.target.value;
        });
    }
});