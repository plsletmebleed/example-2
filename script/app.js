const products = {
    "crazy": {
        "name": "Crazy",
        "price": 31000,
        "count": 0,
        "img": 'images/products/burger-1.png',
        get totalSumm() {
            return this.price * this.count;
        }
    },
    "light": {
        "name": "Light",
        "price": 26000,
        "count": 0,
        "img": 'images/products/burger-2.png',
        get totalSumm() {
            return this.price * this.count;
        }
    },
    "cheeseburger": {
        "name": "CheeseBurger",
        "price": 29000,
        "count": 0,
        "img": 'images/products/burger-3.png',
        get totalSumm() {
            return this.price * this.count;
        }
    },
    "dburger": {
        "name": "dBurger",
        "price": 24000,
        "count": 0,
        "img": 'images/products/burger-4.png',
        get totalSumm() {
            return this.price * this.count;
        }
    },
}; // пример определения объекта

// const productBtns = document.querySelector(''); // это метод для получения 1-го элемента 
// const productBtns = document.querySelectorAll(''); // это метод для получения всеъ элементов

const productBtns = document.querySelectorAll('.wrapper__list-btn'); // [HTML теги]
const wrapperNavbarBtn = document.querySelector('.wrapper__navbar-btn');
const wrapperNavbarBasket = document.querySelector('.wrapper__navbar-basket');
const wrapperNavbarClose = document.querySelector('.wrapper__navbar-close');


wrapperNavbarClose.addEventListener('click', () => {
    wrapperNavbarBasket.classList.remove('active')
});
wrapperNavbarBtn.addEventListener('click', () => {
    wrapperNavbarBasket.classList.toggle('active');
});


productBtns.forEach(button => {
    button.addEventListener('click', () => {
        plusOrMinus(button);
    });
});

function plusOrMinus(button) {
    const parent = button.closest('.wrapper__list-card'); // метод для получения родительского элемента
    const parentId = parent.getAttribute('id'); // получение значения атрибута 
    products[parentId].count += 1;
    const parentIndicator = parent.querySelector('.wrapper__list-count');
    parentIndicator.innerHTML = products[parentId].count;
    parentIndicator.classList.add('active');
    basket();
}

const wrapperNavbarCount = document.querySelector('.warapper__navbar-count');
const wrapperNavbarChecklist = document.querySelector('.wrapper__navbar-checklist');
const wrapperNavbarBottom = document.querySelector('.wrapper__navbar-bottom');
const wrapperNavbarTotal = document.querySelector('.wrapper__navbar-totalprice');

function basket() {
    const allProducts = [];
    let total = 0;
    for (const key in products) {
        const pr = products[key];
        total += pr.count;

        if (pr.count) {
            allProducts.push(pr);
        }

        if (total) {
            wrapperNavbarCount.classList.add('active');
            wrapperNavbarCount.innerHTML = total.toString();
        }
    }
    wrapperNavbarChecklist.innerHTML = '';


    for (let i = 0; i < allProducts.length; i++) {
        wrapperNavbarChecklist.innerHTML += cardItemBuilder(allProducts[i]);
    }
    wrapperNavbarTotal.innerHTML = getTotalPrice();
}

function cardItemBuilder(product) {
    const className = 'wrapper__navbar-';
    return `
        <div class="${className}product">
            <div class="${className}info">
                <img class="${className}productImage" src="${product.img}">
                <div class="${className}infoSub">
                    <p class="${className}infoName">${product.name}</p>
                    <p class="${className}infoName">${product.price}</p>
                </div>
            </div>
            <div class="${className}option" id="${product.name.toLowerCase()}_card">
                <button class="${className}symbol fa-minus" data-symbol="-">-</button>
                <output class="${className}count">${product.count}</output>
                <button class="${className}symbol fa-plus" data-symbol="+">+</button>
            </div>
        </div>
    `;
}

window.addEventListener('click', (e) => {
    const btn = e.target;
    if (btn.classList.contains('wrapper__navbar-symbol')) {
        const attr = btn.getAttribute('data-symbol');
        const parent = btn.closest('.wrapper__navbar-option');
        if (parent) {
           const parentId = parent.getAttribute('id').split('_')[0];
           
           if (attr == '-') {
                products[parentId].count--; 
           } else {
                products[parentId].count++; 
           }
           basket();
        }
    }
});

function getTotalPrice() {
    let total = 0;
    for (const key in products) {
        total += products[key].totalSumm;
    }
    return total;
}

const printBody = document.querySelector('.print__body');
const printFooter = document.querySelector('.print__footer');

wrapperNavbarBottom.addEventListener('click', () => {
    printBody.innerHTML = '';

    for (const key in products) {
        const po = products[key];
        if (po.count) {
            printBody.innerHTML += `
              <p class="print__body-item-name">
                 <span class="name">${po.name}</span>
                 <span>-</span>
                 <span class="count">${po.count}</span>
              </p>
              <p class="prinе__body-item_summ">${po.totalSumm}</p>
           `
        }
    }
    printFooter.innerHTML = `
       <p class="print__footer-detail">
         <span class="print__footer-detail_item">Сумма:${getTotalPrice()}</span>
       </p>
    `;
    window.print();

});


