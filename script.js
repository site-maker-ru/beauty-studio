const btns = document.querySelectorAll('.f-btn');
const items = document.querySelectorAll('.item-row');
const checks = document.querySelectorAll('.srv');

const priceOut = document.getElementById('sumPrice');
const timeOut = document.getElementById('sumTime');

btns.forEach(btn => {
    btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.dataset.cat;
        items.forEach(row => {
            row.style.display = (cat === 'all' || row.dataset.cat === cat) ? 'flex' : 'none';
        });
    });
});

function calcVisit() {
    let sum = 0;
    let mins = 0;

    checks.forEach(c => {
        if (c.checked) {
            sum += Number(c.dataset.price);
            mins += Number(c.dataset.min);
        }
    });

    priceOut.textContent = sum.toLocaleString('ru-RU');

    if (mins === 0) {
        timeOut.textContent = '0 мин';
    } else {
        const h = Math.floor(mins / 60);
        const m = mins % 60;
        timeOut.textContent = h > 0 ? `${h} ч ${m > 0 ? m + ' мин' : ''}` : `${m} мин`;
    }
}

checks.forEach(c => c.addEventListener('change', calcVisit));
