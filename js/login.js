let uname = document.querySelector('#username');
let pass = document.querySelector('#password');
let err = document.querySelector('#error')
const setUserName = 'pratik009';
const setPassword = '123456';

document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    if(uname.value === setUserName && pass.value === setPassword ) {
        window.location.href = 'admin.html';
    }else {
        err.classList.toggle('hidden');
    }
})
