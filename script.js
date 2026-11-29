//your code here

const container = document.getElementById('image-container');
const reset = document.getElementById('reset');
const verify = document.getElementById('verify');
const para = document.getElementById('para');

const images = ['img1', 'img2', 'img3', 'img4', 'img5'];

let selected = [];

const duplicate = images[Math.floor(Math.random() * images.length)];

const tiles = [...images, duplicate];

tiles.sort(() => Math.random() - 0.5);

container.innerHTML = '';

tiles.forEach((image, index) => {
    const img = document.createElement('img');

    img.className = image;
    img.dataset.image = image;
    img.alt = `Tile ${index + 1}`;

    img.addEventListener('click', () => {
        if (selected.length >= 2 || selected.includes(img)) return;

        selected.push(img);
        img.classList.add('selected');

        reset.style.display = 'inline-block';

        verify.style.display = selected.length === 2 ? 'inline-block' : 'none';
    });

    container.appendChild(img);
});

reset.addEventListener('click', () => {
    selected = [];

    document.querySelectorAll('#image-container img').forEach(img => {
        img.classList.remove('selected');
    });

    reset.style.display = 'none';
    verify.style.display = 'none';
    para.textContent = '';
});

verify.addEventListener('click', () => {
    if (selected.length !== 2) return;

    if (selected[0].dataset.image === selected[1].dataset.image) {
        para.textContent = 'You are a human. Congratulations!';
    } else {
        para.textContent = "We can't verify you as a human. You selected the non-identical tiles.";
    }

    verify.style.display = 'none';
});

