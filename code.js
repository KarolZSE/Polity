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
    for (let j = 0; j < 10; j++) {
        temp++;
        AllElements[i][j] = temp;
    }
} 

let SCRL = 0;
const Container = document.getElementById('Container');
Container.addEventListener('scroll', () => {
    SCRL = Container.scrollTop;
    ShowElements();
    console.log(SCRL / 50);
});

function ShowElements() {
    for (let i = 0; i < 10; i++) {
        for (let j = 0; j < 10; j++) {
            Elements[i][j].style.transform = `translateY(${SCRL}px)`;
            Elements[i][j].textContent = AllElements[i + Math.floor(SCRL / 50)][j];
        }
    }
}

ShowElements();