
let toys = [
    {
        name: "Большой шар без рисунка",
        cout: 5,
        year: 1960,
        shape: "шар",
        color: "красный",
        size: "большой",
        favoorite: false,
        image: 'png/h1'
    },

    {
        name: "Красно белый шар с небольшим узором волны",
        cout: 8,
        year: 2000,
        shape: "ромбоэдр",
        color: "красно-белый",
        size: "маленький",
        favoorite: false,
        image: 'png/h2'
    },

    {
        name: "Круглый желтый шар с узором",
        cout: 12,
        year: 1989,
        shape: "шар",
        color: "желтый",
        size: "большой",
        favoorite: false,
        image: 'png/h3'
    },

    {
        name: "Большой зеленый шар с золотыми узорами",
        cout: 6,
        year: 2010,
        shape: "шар",
        color: "зеленый",
        size: "большой",
        favoorite: false,
        image: 'png/h4'
    },

    {
        name: "Скопление маленьких красных шаров с небольшой веточкой елки",
        cout: 5,
        year: 1972,
        shape: "сферы",
        color: "красный",
        size: "средний",
        favoorite: false,
        image: 'png/h5'
    },

    {
        name: "Красный шар с красными узорами",
        cout: 8,
        year: 1990,
        shape: "сфера",
        color: "красный",
        size: "больше",
        favoorite: false,
        image: 'png/h6'
    },

    {
        name: "Прозрачный шар",
        cout: 12,
        year: 2017,
        shape: "сфера",
        color: "безцветный",
        size: "средний",
        favoorite: false,
        image: 'png/h7'
    },

    {
        name: "Красный шар",
        cout: 6,
        year: 1987,
        shape: "сфера",
        color: "красный",
        size: "средний",
        favoorite: false,
        image: 'png/h8'
    },

    {
        name: "Белый колокольчик с золотыми узорами",
        cout: 5,
        year: 1984,
        shape: "колокольчик",
        color: "белый",
        size: "средний",
        favoorite: false,
        image: 'png/h9'
    },

    {
        name: "Белый шар с золотыми серыми",
        cout: 8,
        year: 1985,
        shape: "шар",
        color: "белый",
        size: "большой",
        favoorite: false,
        image: 'png/h10'
    },

    {
        name: "Белая шишка с небольшими выпуклостями",
        cout: 12,
        year: 1991,
        shape: "шишка",
        color: "белый",
        size: "маленький",
        favoorite: false,
        image: 'png/h11'
    },

    {
        name: "Белая сфера с блестящими узорами того же цвета",
        cout: 6,
        year: 1955,
        shape: "шар",
        color: "белый",
        size: "большой",
        favoorite: false,
        image: 'png/h12'
    },

    {
        name: "Синий шар с рисунком леса",
        cout: 5,
        year: 210,
        shape: "шар",
        color: "голубой",
        size: "средний",
        favoorite: false,
        image: 'png/h13'
    },

    {
        name: "Синий шар с рисунком деревни",
        cout: 8,
        year: 2001,
        shape: "шар",
        color: "голубой",
        size: "большой",
        favoorite: false,
        image: 'png/h14'
    },

    {
        name: "Синий колокольчик с рисунком деревни",
        cout: 12,
        year: 2005,
        shape: "колокольчик",
        color: "голубой",
        size: "средний",
        favoorite: false,
        image: 'png/h15'
    },

    {
        name: "Синяя шишка с рисунком леса",
        cout: 6,
        year: 2000,
        shape: "шишка",
        color: "голубой",
        size: "маленький",
        favoorite: false,
        image: 'png/h16'
    },

]


const toysGrid = document.querySelector(".toys-greed");


toys.forEach((toy, index) => {
    const toyBox = document.createElementment("div");
    const img = document.createElement("img");
    img.srch = toy.image;
    img.classList.add("toy");
    img.draggable = true;
    img.dataset.index = index;

    const coutBox = document.createElementment("div");
    coutBox.textContent = toy.cout;
    coutBox.style.color = "white";
    coutBox.style.textAlign = "centet";
    coutBox.style.fontSize = "14px";
});


toys.forEach(toy => {
    console.log( toy.name + " - " + toy.color + ", форма: " + toy.shape + ", количество: " + toy.cout );
});

let updatedToys = toys.map(toy => {
    return { 
        ...toy, 
        count: toy.cout + 10
    };
});

console.log(updatedToys);


let toyStore ={
    list: ["redBall", "BlueBall", "star"],
    
    getToy(index) {
        return this.list[index];
    }
};



let tree = {
    type: "snowy",
    background: "living_room",
    garland: "multi",
    toys: [
        {id: 1, x: 120, y: 240, type: "ball_red"},
        {id: 2, x: 160, y: 300, type: "bell_gold"}
    ]
};


