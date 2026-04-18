document.addEventListener('DOMContentLoaded', function () {

    const modalEl = document.getElementById('loginModal');
    const loginModal = new bootstrap.Modal(modalEl);

    const mainApp = document.getElementById('mainApp');
    const userInfo = document.getElementById('userInfo');
    const adminBtn = document.getElementById('adminBtn');

    // =========================
    // CEK LOGIN SAAT REFRESH
    // =========================
    if (localStorage.getItem('isLoggedIn') === 'true') {

        mainApp.classList.remove('d-none');

        // bersihin backdrop kalau ada
        document.body.classList.remove('modal-open');
        document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());

        const role = localStorage.getItem('userRole');
        const username = localStorage.getItem('username');

        userInfo.textContent = `${role === 'admin' ? 'Admin' : 'Guru'}: ${username}`;
        adminBtn.style.display = role === 'admin' ? 'block' : 'none';

        showDashboard();

    } else {
        // kalau belum login → tampilkan modal
        loginModal.show();
    }

    // =========================
    // LOGIN HANDLER
    // =========================
    document.getElementById('loginForm').addEventListener('submit', function (e) {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (username === 'admin' && password === 'admin123') {

            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userRole', 'admin');
            localStorage.setItem('username', username);

            loginSuccess('Admin', username, true);

        } else if (username === 'guru' && password === 'guru123') {

            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userRole', 'guru');
            localStorage.setItem('username', username);

            loginSuccess('Guru', username, false);

        } else {
            alert('Username atau password salah!');
        }
    });

    // =========================
    // LOGOUT
    // =========================
    document.getElementById('logoutBtn').addEventListener('click', function () {
        localStorage.clear();
        location.reload();
    });

    // =========================
    // FUNCTION SUCCESS LOGIN
    // =========================
    function loginSuccess(roleText, username, isAdmin) {

        loginModal.hide();

        // tunggu animasi bootstrap selesai
        setTimeout(() => {
            document.body.classList.remove('modal-open');
            document.body.style = '';
            document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
        }, 300);

        mainApp.classList.remove('d-none');
        userInfo.textContent = `${roleText}: ${username}`;
        adminBtn.style.display = isAdmin ? 'block' : 'none';

        showDashboard();
    }

});