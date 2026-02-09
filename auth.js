document.addEventListener('DOMContentLoaded', () => {
    
    let currentRole = 'student';
    let authMode = 'login';

    const tabLogin = document.getElementById('tab-login');
    const tabSignup = document.getElementById('tab-signup');
    const btnStudent = document.getElementById('btn-student');
    const btnCompany = document.getElementById('btn-company');
    const signupFields = document.getElementById('signup-fields');
    const authBtn = document.getElementById('main-auth-btn');
    const emailWarning = document.getElementById('email-warning');
    const emailInput = document.getElementById('email');
    const authForm = document.getElementById('auth-form');

    window.toggleAuthMode = function(mode) {
        authMode = mode;
        tabLogin.classList.toggle('active', mode === 'login');
        tabSignup.classList.toggle('active', mode === 'signup');

        if (mode === 'signup') {
            signupFields.style.display = 'block';
            authBtn.innerText = 'Create Account';
        } else {
            signupFields.style.display = 'none';
            authBtn.innerText = 'Initialize Access';
        }
    };

    window.setRole = function(role) {
        currentRole = role;
        btnStudent.classList.toggle('active', role === 'student');
        btnCompany.classList.toggle('active', role === 'company');

        if (role === 'student') {
            emailWarning.style.visibility = 'visible';
            emailInput.placeholder = "University Email (.edu.jo)";
        } else {
            emailWarning.style.visibility = 'hidden';
            emailInput.placeholder = "Company Email";
        }
    };

    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailValue = emailInput.value.toLowerCase();

        if (currentRole === 'student' && !emailValue.endsWith('.edu.jo')) {
            alert("⚠️ تنبيه: الطلاب يجب أن يستخدموا إيميل الجامعة المنتهي بـ .edu.jo");
            return;
        }

        alert(`Success! Logging you in as ${currentRole}...`);
        
        if (currentRole === 'student') {
            window.location.href = 'student-dash.html';
        } else {
            window.location.href = 'CompanyDashboard.html';
        }
    });

    setRole('student');
    toggleAuthMode('login');
});

const fullName = document.getElementById('fullname').value;
localStorage.setItem('studentFullName', fullName);