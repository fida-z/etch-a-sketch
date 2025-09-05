const container = document.querySelector('.container');
function createGrid(n){

    let divElem;

    if(container.hasChildNodes()){
        while (container.firstChild) {
            container.removeChild(container.firstChild);
            }
    }

    for(let i=1; i<=n*n;i++){
        divElem = document.createElement('div');
        divElem.classList= 'element';
        divElem.style.flex = `0 0 ${100/n}%`;
        container.appendChild(divElem);
        
    }

}

createGrid(16);

function rgbRandomise(){
    let rand = Math.floor(Math.random() * (257));
    return rand;
}


let elems = document.querySelectorAll('.element');

elems.forEach(elem => {
    let count = 0; 
    let op = 1.0;

    elem.addEventListener('mouseover',() =>{
        
        count++;
        actions(count,elem,op);
        if(op>0.2){
            op-=0.1;
        }

    } )
})

function actions(count,elem,op){
    if(count === 1){
     elem.style.backgroundColor=`rgb(${rgbRandomise()},${rgbRandomise()},${rgbRandomise()})`;   
    }
    else if(count > 1){
        elem.style.opacity=op;
    }
}

const button = document.querySelector('.grid-btn');
button.addEventListener('click', () => {
    let gridVal = prompt("Specify grid dimensions: ");
    createGrid(gridVal);
    })




