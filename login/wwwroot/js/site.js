const loginFormElement = document.getElementById('loginFormElement');
const errorMessage = document.getElementById('errorMessage');
const successMessage = document.getElementById('successMessage');
const loginButton = document.getElementById('loginButton');


window.addEventListener('DOMContentLoaded', function () {
    @if (!string.IsNullOrEmpty(Model.ErrorMessage)) {
        <text>
            errorMessage.classList.add('show');
        </text>
    }
});

loginFormElement.addEventListener('submit', function (e) {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    
    errorMessage.classList.remove('show');
    successMessage.classList.remove('show');

    
    if (!username || !password) {
        e.preventDefault();
        showError('Please enter both username and password.');
        return;
    }

    
    loginButton.classList.add('loading');
    loginButton.disabled = true;
});

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
    loginButton.classList.remove('loading');
    loginButton.disabled = false;
}

