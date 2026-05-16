let menu = document.querySelector('#menubar');
let mobNav = document.querySelector('#mobnav');
let closeicon = document.querySelector('#closeicon');

menu.addEventListener('click', () => {
    mobNav.classList.toggle('hidden');
    
    menu.classList.add('hidden');
    closeicon.classList.remove('hidden');
});

closeicon.addEventListener('click', () => {
    mobNav.classList.add('hidden');

    menu.classList.remove('hidden');
    closeicon.classList.add('hidden');
});
