const modal = document.getElementById('modal');
const form = document.getElementById('feedbackForm');
const messageDiv = document.getElementById('message');

// Восстановить данные при загрузке
loadFormData();

// Открыть форму
function openForm() {
    modal.classList.add('active');
    history.pushState({ formOpen: true }, '', '#feedback');
    document.body.style.overflow = 'hidden';
}

// Закрыть форму
function closeForm() {
    modal.classList.remove('active');
    if (history.state?.formOpen) {
        history.back();
    }
    document.body.style.overflow = 'auto';
    hideMessage();
}

// Обработчик кнопки "Назад"
window.addEventListener('popstate', function() {
    if (!location.hash.includes('feedback') && modal.classList.contains('active')) {
        closeForm();
    }
});

// Сохранить данные в LocalStorage
function saveFormData() {
    const data = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        organization: document.getElementById('organization').value,
        message: document.getElementById('messageText').value,
        privacyPolicy: document.getElementById('privacyPolicy').checked
    };
    localStorage.setItem('formData', JSON.stringify(data));
}

// Загрузить данные из LocalStorage
function loadFormData() {
    const saved = localStorage.getItem('formData');
    if (saved) {
        const data = JSON.parse(saved);
        document.getElementById('fullName').value = data.fullName || '';
        document.getElementById('email').value = data.email || '';
        document.getElementById('phone').value = data.phone || '';
        document.getElementById('organization').value = data.organization || '';
        document.getElementById('messageText').value = data.message || '';
        document.getElementById('privacyPolicy').checked = data.privacyPolicy || false;
    }
}

// Очистить сохраненные данные
function clearFormData() {
    localStorage.removeItem('formData');
    form.reset();
}

// Показать сообщение
function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';
}

// Скрыть сообщение
function hideMessage() {
    messageDiv.style.display = 'none';
}

// Отправка формы
form.addEventListener('submit', async function(e) {
    e.preventDefault();
    
    // Сохраняем данные перед отправкой
    saveFormData();
    
    const submitBtn = this.querySelector('.submit-btn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Отправка...';
    
    try {
        // Замените на ваш URL бекенда
        const response = await fetch('https://formcarry.com/s/YOUR_FORM_ID', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                fullName: document.getElementById('fullName').value,
                email: document.getElementById('email').value,
                phone: document.getElementById('phone').value,
                organization: document.getElementById('organization').value,
                message: document.getElementById('messageText').value
            })
        });
        
        if (response.ok) {
            showMessage('Сообщение отправлено!', 'success');
            clearFormData();
            setTimeout(closeForm, 2000);
        } else {
            throw new Error('Ошибка отправки');
        }
        
    } catch (error) {
        showMessage('Ошибка отправки. Попробуйте еще раз.', 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Отправить';
    }
});

// Сохранять данные при вводе
form.addEventListener('input', saveFormData);