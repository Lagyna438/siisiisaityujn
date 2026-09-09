const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const btn = document.getElementById('snap-btn');
const resultImg = document.getElementById('result-img');

// Включаем доступ к камере (не забудь нажать "Разрешить" в браузере!)
navigator.mediaDevices.getUserMedia({ video: true })
    .then(stream => {
        video.srcObject = stream;
    })
    .catch(err => {
        console.error("Камера заблокирована или не найдена:", err);
    });

// Логика клика по кнопке
btn.addEventListener('click', () => {
    // Настраиваем размер холста под видео
    canvas.width = 640;
    canvas.height = 480;
    
    // Делаем снимок с видеокадра
    canvas.getContext('2d').drawImage(video, 0, 0, 640, 480);
    
    // Превращаем холст в локальную ссылку-картинку
    const imageDataUrl = canvas.toDataURL('image/png');
    
    // Вставляем ссылку в тег <img>, чтобы фото появилось на экране
    resultImg.src = imageDataUrl;
    resultImg.style.display = 'block'; // Делаем картинку видимой
    
    btn.innerText = "Вспышка! 📸";
    setTimeout(() => btn.innerText = "Сделать фото", 1500);
});
