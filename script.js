// script.js
// Dinamik menyu obyektləri (sən verdiyin menyudan seçmələr düzəldildi və təmizləndi)
const MENU = [
    {
        id: 'salatlar',
        title: 'Salatlar',
        items: [
            {name: 'Çoban salatı', price: '5.00'},
            {name: 'Manqal salatı', price: '5.00'},
            {name: 'Pomidor turşulu', price: '6.00'},
            {name: 'Caesar krevetka', price: '12.00'},
            {name: 'Sezar toyuq', price: '8.00'},
            {name: 'BeerBank salat', price: '15.00'}
        ]
    },
    {
        id: 'sorba',
        title: 'Sorbalar',
        items: [
            {name: 'Tomat', price: '4.00'},
            {name: 'Düşbərə', price: '5.00'},
            {name: 'Marçi', price: '4.00'}
        ]
    },
    {
        id: 'mezeler',
        title: 'Mezeler',
        items: [
            {name: 'Krevetka çay', price: '10.00'},
            {name: 'Krevetka daniz', price: '9.00'},
            {name: 'Farel hisə verilmiş', price: '9.00'},
            {name: 'Dorado hisə verilmiş', price: '15.00'},
            {name: 'Samayka', price: '2.00'},
            {name: 'Sosis assorti böyük', price: '18.00'},
            {name: 'Sosis assorti kiçik', price: '12.00'},
            {name: 'Nachos', price: '8.00'},
            {name: 'Püsta', price: '6.00'},
            {name: 'Soğan halqaları', price: '5.00'},
            {name: 'Toyuq qanadları suxari', price: '4.00'},
            {name: 'Toyuq qanadları BBQ', price: '5.00'},
            {name: 'Bildirçin hisə verilmiş', price: '3.50'},
            {name: 'Boğaz hisə verilmiş', price: '2.50'},
            {name: 'Boğaz qızartma', price: '3.00'},
            {name: 'Boğaz qızartma turşulu', price: '4.00'},
            {name: 'Boğaz qızartma BBQ', price: '4.00'},
            {name: 'Patanak', price: '4.00'},
            {name: 'Patanak turşulu', price: '5.00'},
            {name: 'Patanak BBQ', price: '5.00'},
            {name: 'Qrenki sadə', price: '4.00'},
            {name: 'Qrenki pendirli (BeerBank sousu ilə)', price: '6.00'},
            {name: 'Düşbərə', price: '4.00'},
            {name: 'Cipsi Lays', price: '3.00'},
            {name: 'Cipsi Doritos', price: '3.00'},
            {name: 'Semıçka ağ', price: '3.00'},
            {name: 'Semıçka qara', price: '3.00'},
            {name: 'Araxis', price: '4.00'},
            {name: 'Suxari', price: '3.00'},
            {name: 'Ciyər qızartma', price: '4.00'},
            {name: 'Saçaq pendir sadə', price: '3.00'},
            {name: 'Saçaq pendir qızartma', price: '3.50'},
            {name: 'Noxud', price: '3.00'},
            {name: 'Noxud qızartma', price: '4.00'},
            {name: 'Toyuq popcorn', price: '5.00'},
            {name: 'Krevetka popcorn', price: '7.00'},
            {name: 'Göbələk cipsi', price: '5.00'},
            {name: 'Ot basdırma', price: '6.00'},
            {name: 'Kilka qızartma', price: '5.00'},
            {name: 'Fimi', price: '5.00'},
            {name: 'Siyanak (soyutma kartof ilə)', price: '10.00'},
            {name: 'Sosis konfet', price: '6.00'},
            {name: 'Sosis südlü', price: '5.00'},
            {name: 'Sosis iveriya', price: '5.00'},
            {name: 'Sosis sardelka', price: '5.00'},
            {name: 'Krakov kolbasa pomidorlu', price: '9.00'},
            {name: 'Krakov kolbasa pendirli', price: '10.00'},
            {name: 'Nuggets', price: '5.00'},
            {name: 'Pendir çubuqları', price: '6.00'},
            {name: 'Kalmar halqa', price: '8.00'},
            {name: 'Krevetka tempura', price: '12.00'},
            {name: 'Krevetka okean (pomidor sousu ilə)', price: '15.00'},
            {name: 'Xoruzun ağ atı', price: '20.00'},
            {name: 'Mini qutab', price: '6.00'},
            {name: 'Gürza soyutma', price: '5.00'},
            {name: 'Gürza qızartma', price: '5.00'},
            {name: 'Russkiy stol', price: '30.00'},
            {name: 'Limon xiyar', price: '3.00'},
            {name: 'Limon kök', price: '3.00'},
            {name: 'Limonlu tavada krevetka', price: '20.00'},
            {name: 'Çöp şiş krevetka', price: '17.00'}
        ]
    },

    {
        id: 'qovurma',
        title: 'Qovurmalar & Plovlar',
        items: [
            {name: 'Tava qovurma', price: '35.00'},
            {name: 'Tava qovurma (kiçik)', price: '20.00'},
            {name: 'Tursulu plov', price: '10.00'},
            {name: 'Quzu buğlama', price: '12.00'}
        ]
    },
    {
        id: 'kabablar',
        title: 'Kabablar',
        items: [
            {name: 'Antrikot', price: '10.00'},
            {name: 'Lülə kababı', price: '9.00'},
            {name: 'Toyuq kababı', price: '7.00'},
            {name: 'Xan kababı', price: '9.00'},
            {name: 'Sapalaq kababı', price: '15.00'}
        ]
    },
    {
        id: 'sac',
        title: 'Sac Yeməklər',
        items: [
            {name: 'Quzu atı (sac)', price: '25.00'},
            {name: 'Canatı (sac)', price: '30.00'},
            {name: 'Çolpa (sac)', price: '22.00'},
            {name: 'Broyler (sac)', price: '20.00'}
        ]
    },
    {
        id: 'balıq',
        title: 'Balıq Yeməkləri',
        items: [
            {name: 'Qızılbalıq', price: '18.00'},
            {name: 'Levrek', price: '16.00'},
            {name: 'Çupra', price: '16.00'},
            {name: 'Farel', price: '12.00'}
        ]
    },
    {
        id: 'bar',
        title: 'Bar & İçkilər',
        items: [
            {name: 'Paulaner 500ml', price: '8.00'},
            {name: 'Erdinger 500ml', price: '8.00'},
            {name: 'Carlsberg 500ml', price: '5.00'},
            {name: 'Xırdalan 500ml', price: '2.80'},
            {name: 'BeerBank (special)', price: '15.00'}
        ]
    },
    {
        id: 'kokteyl',
        title: 'Kokteyllər & Non-Alcho',
        items: [
            {name: 'Mohito', price: '6.00'},
            {name: 'Pornstar Martini', price: '9.00'},
            {name: 'Aperol Spritz', price: '10.00'},
            {name: 'Milkshake', price: '8.00'}
        ]
    },
    {
        id: 'desert',
        title: 'Desertlər',
        items: [
            {name: 'Dondurma', price: '5.00'},
            {name: 'Cheesecake', price: '8.00'},
            {name: 'Türk paxlava', price: '5.00'}
        ]
    }
];
MENU.push({
    id: 'canli-tedbirler',
    title: 'Canlı Tədbirlər',
    items: [
        {name: 'Qarabağ vs Atletico Bilbao (Futbol)', price: '15.00'},
        {name: 'Canlı Musiqi: Jazz Night', price: '10.00'},
        {name: 'Stand-up Komediya Gecəsi', price: '12.00'},
        {name: 'Canlı Musiqi: Rock Band', price: '10.00'},
        {name: 'Futbol Finalı: Real Madrid vs Barcelona', price: '20.00'}
    ]
});


// DOM referansları
const menuEl = document.getElementById('menu');
const searchInput = document.getElementById('search');
const filterSelect = document.getElementById('filter-section');

// Render filter seçimi
function populateFilter(){
    MENU.forEach(section => {
        const opt = document.createElement('option');
        opt.value = section.id;
        opt.textContent = section.title;
        filterSelect.appendChild(opt);
    });
}

// Render menyu kartları
function renderMenu(data){
    menuEl.innerHTML = '';
    data.forEach(section => {
        const card = document.createElement('div');
        card.className = 'card';
        // başlıq və toggle
        const header = document.createElement('div');
        header.className = 'section-toggle';
        header.innerHTML = `<div class="meta"><h2>${section.title}</h2><span class="badge">${section.items.length}</span></div>
                        <div class="chev">▼</div>`;
        // content
        const list = document.createElement('div');
        list.className = 'section-list';
        section.items.forEach(item => {
            const it = document.createElement('div');
            it.className = 'item';
            it.innerHTML = `<div class="name">${item.name}</div><div class="price">${item.price} ₼</div>`;
            list.appendChild(it);
        });

        // başlangıçda açıq saxla
        header.addEventListener('click', () => {
            const isHidden = list.style.display === 'none';
            list.style.display = isHidden ? 'block' : 'none';
            header.querySelector('.chev').textContent = isHidden ? '▼' : '▲';
        });

        card.appendChild(header);
        card.appendChild(list);
        menuEl.appendChild(card);
    });
}

// Axtarış və filter loqikası
function applyFilters(){
    const q = searchInput.value.trim().toLowerCase();
    const sectionFilter = filterSelect.value;

    const filtered = MENU
        .filter(sec => !sectionFilter || sec.id === sectionFilter)
        .map(sec => {
            if(!q) return sec;
            const items = sec.items.filter(it => (it.name + ' ' + it.price).toLowerCase().includes(q));
            return {...sec, items};
        })
        .filter(sec => sec.items.length > 0);

    renderMenu(filtered);
}

// init
populateFilter();
renderMenu(MENU);

// events
searchInput.addEventListener('input', applyFilters);
filterSelect.addEventListener('change', applyFilters);
