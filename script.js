const container = document.querySelector('.container');
const fragment = document.createDocumentFragment();

const openModal = document.querySelector('.openModal');
const openModalBtn = document.createElement('button');
openModalBtn.textContent = "Set Grid"
openModalBtn.className = "openModalBtn"
openModal.appendChild(openModalBtn);
const setGrid = document.getElementById('setGrid');
const setConfirm = document.getElementById('setConfirm');
const closeBtn = document.getElementById('closeBtn');
const getRow = document.getElementById('inputGrid');
const errorMessage = document.querySelector('#errorMessage');
errorMessage.style.color = "red";
errorMessage.style.fontWeight = "800";

openModalBtn.addEventListener('click', () => {
    errorMessage.hidden = true;
    setGrid.showModal();
});

function randomRGB(){
   let red = Math.floor(Math.random() * 256);
   let green = Math.floor(Math.random() * 256);
   let blue = Math.floor(Math.random() * 256);
   let rgb = `rgb(${red}, ${green}, ${blue})` 
   return rgb;
};

setConfirm.addEventListener('click', () => {
    
   
    const inputGrid = Number(getRow.value);

    if (inputGrid > 100){
        errorMessage.hidden = false;
        errorMessage.textContent = "Do not exceed 100";
        return;
    } else if (inputGrid <= 0){
        errorMessage.hidden = false;
        errorMessage.textContent = "Enter a valid number (1-100)";
        return;
    } else if(inputGrid <= 100){
        setGrid.close();
    }
    for (let i = 0; i < inputGrid; i++){
        for (let j = 0; j < inputGrid; j++){
            let squares = document.createElement('div');
            squares.className = "squares";
            const size = 100 / inputGrid;
            squares.style.width = `${size}%`;
            squares.addEventListener('mouseover', () => {
                squares.style.backgroundColor = randomRGB();
            });

            fragment.appendChild(squares);
        };
    };

    container.replaceChildren(fragment);
});

closeBtn.addEventListener('click', () => {
    setGrid.close();
});

setGrid.addEventListener('click', (event) => {
    if (event.target === setGrid){
        setGrid.close();
    };
});
