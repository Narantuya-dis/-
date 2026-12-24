document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Модальное окно ---
    const modal = document.getElementById('modal');
    const closeModalBtn = document.getElementById('closeModal');
    const openModalBtns = document.querySelectorAll('#openModalBtn, #openModalBtnHero');

    function openModal() {
        if (modal) modal.classList.add('active');
    }

    function closeModal() {
        if (modal) modal.classList.remove('active');
    }

    // Навешиваем слушатели на кнопки «Записаться»
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', openModal);
    });

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    // Закрытие по клику вне окна
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });


    // --- 2. Обработка формы (валидация и имитация отправки) ---
    const form = document.getElementById('bookingForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Останавливаем перезагрузку страницы

            const nameInput = form.querySelector('input[name="name"]');
            const phoneInput = form.querySelector('input[name="phone"]');
            const serviceSelect = form.querySelector('select[name="service"]');

            // Простая проверка: если поля пустые, браузер сам покажет подсказку (required),
            // но мы можем добавить свою логику.
            if (!nameInput.value.trim() || !phoneInput.value.trim()) {
                alert('Пожалуйста, заполните все поля.');
                return;
            }

            // Имитация отправки данных
            const bookingData = {
                name: nameInput.value.trim(),
                phone: phoneInput.value.trim(),
                service: serviceSelect.value
            };

            console.log('Заявка получена:', bookingData);
            alert(`Спасибо, ${bookingData.name}! Ваша заявка на "${bookingData.service}" принята. Мы перезвоним вам.`);
            
            form.reset(); // Очищаем форму
            closeModal(); // Закрываем окно
        });
    }


    // --- 3. Мобильное меню (бургер) ---
    const burgerBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');

    if (burgerBtn && navLinks) {
        burgerBtn.addEventListener('click', () => {
            // Переключаем класс, который показывает меню на мобильных
            navLinks.classList.toggle('active-mobile');
            
            // Меняем иконку (можно добавить класс для анимации полоски)
            const isOpen = navLinks.classList.contains('active-mobile');
            burgerBtn.setAttribute('aria-expanded', isOpen);
        });
    }
});
