const validacion = /^([0-9]+|[()+\-*/]|\s)+$/;
let btn1 = document.getElementById("btn_generar");
let arbol = document.getElementById("contenido_arbol");
const estilos = {
  color: '#000a79ff',
  outline: false,
  endPlugOutline: false,
  endPlugSize: 1,
  starPlig: 'behind',
  endPlug: 'behind'
};

const nodo=(valor,id)=>{
    return `<div class='col-2 align-self-end'><span id="${id}"class='btn btn-success rounded-circle'>${valor}</span></div>`
}
const nodo1=(valor,id)=>{
    return `<div class='col-2'><span id="${id}" class='btn btn-primary rounded-circle'>${valor}</span></div>`
}

const nodoParentesis =(id, tipo) =>{
    return `<div class="nodo-container"><span id="${id}" class="btn btn-warning rounded-circle">${tipo === 'open' ? '(' : ')'}</span></div>`;
}

btn1.addEventListener("click", function () {
    let expresion = document.getElementById("expresion").value;

    if (validacion.test(expresion)) {
        let hojas = expresion.split(/[+\-*/]/); // separar los números
        let operador = expresion.split(/[0-9]+/); // tomar el operador
        operador=operador[1];

        arbol.innerHTML=nodo(hojas[0],"a");
        arbol.innerHTML+=nodo1(operador,"o");
        arbol.innerHTML+=nodo(hojas[1],"b");



        arbol.innerHTML=nodo(hojas[0],"d");
        arbol.innerHTML+=nodo1(operador,"f");
        arbol.innerHTML+=nodo(hojas[1],"g");


        new LeaderLine(
            document.getElementById("d"),
            document.getElementById("f"),estilos
        );
        new LeaderLine(
            document.getElementById("g"),
            document.getElementById("b"),estilos
        );





        new LeaderLine(
            document.getElementById("o"),
            document.getElementById("a"),estilos
        );
        new LeaderLine(
            document.getElementById("o"),
            document.getElementById("b"),estilos
        );
    } else {
        alert("no cumple");
    }
});