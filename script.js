// CONTROLE DE MODO CLARO E ESCURO
const btnLight = document.getElementById('btnLight');
const btnDark = document.getElementById('btnDark');

btnLight.addEventListener('click', () => {
    document.body.classList.add('light-mode');
    btnLight.classList.add('active');
    btnDark.classList.remove('active');
});

btnDark.addEventListener('click', () => {
    document.body.classList.remove('light-mode');
    btnDark.classList.add('active');
    btnLight.classList.remove('active');
});

// ATUALIZAÇÃO DE PREÇO DOS REFRIGERANTES AO MUDAR TAMANHO (1L / 2L)
const selectSizes = document.querySelectorAll('.select-size');

selectSizes.forEach(select => {
    select.addEventListener('change', (e) => {
        const card = e.target.closest('.menu-item-info');
        const priceDisplay = card.querySelector('.price-display');
        const price1L = parseFloat(e.target.getAttribute('data-price-1l'));
        const price2L = parseFloat(e.target.getAttribute('data-price-2l'));

        if (e.target.value === '2L') {
            priceDisplay.textContent = `R$ ${price2L.toFixed(2).replace('.', ',')}`;
        } else {
            priceDisplay.textContent = `R$ ${price1L.toFixed(2).replace('.', ',')}`;
        }
    });
});

// CONTROLE DO CUBO 3D
const cube = document.getElementById('cube');

if (cube) {
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let rotation = { x: -15, y: 0 };

    cube.addEventListener('mouseenter', () => cube.classList.remove('rotating'));
    cube.addEventListener('mouseleave', () => { if (!isDragging) cube.classList.add('rotating'); });

    function updateRotation() {
        cube.style.transform = `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`;
    }

    cube.addEventListener('mousedown', (e) => {
        isDragging = true;
        cube.classList.remove('rotating');
        previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;
        rotation.y += deltaX * 0.5;
        rotation.x -= deltaY * 0.5;
        updateRotation();
        previousMousePosition = { x: e.clientX, y: e.clientY };
    });

    window.addEventListener('mouseup', () => { isDragging = false; });
}