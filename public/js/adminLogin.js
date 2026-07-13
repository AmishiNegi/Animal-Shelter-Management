document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('logInForm');
    if (!form) {
        console.error('logInForm not found on the page');
        return;
    }

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        try {
            const res = await fetch('/admin/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });

            if (res.status === 200) {
                window.location.href = '/admin/home';
            } else if (res.status === 400) {
                alert('Did not receive credentials');
            } else if (res.status === 401 || res.status === 404) {
                alert('Incorrect credentials');
            } else if (res.status === 500) {
                alert('Database error');
            } else {
                alert(`Server error (status ${res.status})`);
            }
        } catch (err) {
            // This is the branch that was silently disappearing before -
            // network errors, the server being down, etc. now actually show up.
            console.error('Login request failed:', err);
            alert('Could not reach the server. Is it running?');
        }
    });
});