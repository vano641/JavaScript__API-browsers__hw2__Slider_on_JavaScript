
const sliderImgList = document.querySelectorAll('.slider__items_slide');
const radioBtns = document.querySelector('.radioButtons');
const radioBtnsAll = document.querySelectorAll('input[type="radio"]');
const leftButton = document.getElementById('leftBtn');
const rightButton = document.getElementById('rightBtn');

// Нажатие на радиокнопки
radioBtnsAll.forEach((radio, radioIndex) => { // определяем индекс выбранной РадиоКнопки
    radio.addEventListener('click', () => {
        sliderImgList.forEach((img, imgIndex) => {
            img.classList.remove('imgOn'); // делаем все картинки не видимыми
            if (radioIndex === imgIndex) {
                img.classList.add('imgOn'); // если индекс кнопки соответствует индексу картинки делаем ее видимой
            }
        });
    })
})
// Кнопка налево
leftButton.addEventListener('click', ev => {
    let currentImg = 0;
        sliderImgList.forEach((element, index) => { // находим индекс активной картинки
            if (element.classList.contains('imgOn')) {
                currentImg = index;
            }
        });
        sliderImgList[currentImg].classList.remove('imgOn'); // делаем ее не активной
        radioBtnsAll[currentImg].checked = false; // делаем радиокнопку не активной (не обязательно)
        currentImg--; // уменьшаем счетчик

        if (currentImg < 0) {
            currentImg = sliderImgList.length - 1; // если счетчик < 0, то обращаемся к последнему элементу массива картинок
            sliderImgList[currentImg].classList.add('imgOn');
            radioBtnsAll[currentImg].checked = true; // делаем радикнопку активной
                    
        } else {
            sliderImgList[currentImg].classList.add('imgOn');
            radioBtnsAll[currentImg].checked = true;
        }
});
// Кнопка направо
rightButton.addEventListener('click', ev => {
    let currentImg = 0;
        sliderImgList.forEach((element, index) => { // находим индекс активной картинки
            if (element.classList.contains('imgOn')) {
                currentImg = index;
            }
        });
        sliderImgList[currentImg].classList.remove('imgOn'); // делаем ее не активной
        radioBtnsAll[currentImg].checked = false;
        currentImg++; // увеличиваем счетчик

        if (currentImg >= sliderImgList.length) {
            currentImg = 0; // если счетчик > размера массива, то обращаемся к первому элементу массива картинок
            sliderImgList[currentImg].classList.add('imgOn');
            radioBtnsAll[currentImg].checked = true;
                    
        } else {
            sliderImgList[currentImg].classList.add('imgOn');
            radioBtnsAll[currentImg].checked = true;
        }
});