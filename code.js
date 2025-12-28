const Grid = document.getElementById('Grid');

let Elements = [];
for (let i = 0; i < 10; i++) {
    Elements[i] = [];
    for (let j = 0; j < 10; j++) {
        const block = document.createElement('div');
        block.classList.add('blocks');
        Elements[i][j] = block;
        Grid.appendChild(block);
    }
}


let AllElements = [];
let temp = 0;
for (let i = 0; i < 1000; i++) {
    AllElements[i] = [];
    for (let j = 0; j < 1000; j++) {
        temp++;
        AllElements[i][j] = temp;
    }
} 

let ScTop = 0;
let ScLeft = 0;
const Container = document.getElementById('Container');
Container.addEventListener('scroll', () => {
    ScTop = Container.scrollTop;
    ScLeft = Container.scrollLeft;
    ShowElements();
});

function ShowElements() {
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            Elements[i][j].style.transform = `translateX(${ScLeft}px) translateY(${ScTop}px)`;
            Elements[i][j].textContent = AllElements[i + Math.round(ScTop / 50)][j + Math.round(ScLeft / 50)];
        }
    }
}

ShowElements();