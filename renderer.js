const nota1 = document.getElementById('nota1');
const nota2 = document.getElementById('nota2');
const nota3 = document.getElementById('nota3');

const btnCalcular = document.getElementById('btnCalcular');
const popup = document.getElementById('popup');
const datos = document.getElementById('datos');

const lblTotal = document.getElementById('lblTotal');
const lblGeneral = document.getElementById('lblGeneral');
const lblMayor = document.getElementById('lblMayor');
const lblMenor = document.getElementById('lblMenor');

const mensaje = document.getElementById('mensaje');

let contador = 0;
let acumulador = 0;

let mayor;
let menor;
let nombreMayor = "";
let nombreMenor = "";

btnAgregar.addEventListener('click', agregarRegistro);

function agregarRegistro(){

    const campo1 = txtCampo1.value.trim();
    const campo2a = txtCampo2.value.trim();
    const campo3a = txtCampo3.value.trim();

    if(campo1 === '' || campo2a === '' || campo3a === ''){
        mensaje.textContent = "Complete todos los campos";
        return;
    }

    const campo2 = parseFloat(campo2a);
    const campo3 = parseFloat(campo3a);

    if(isNaN(campo2) || isNaN(campo3)){
        mensaje.textContent = "Datos inválidos";
        return;
    }

    mensaje.textContent = "";

    let resultado = campo2 + campo3;

    contador++;
    acumulador += resultado;

    if(contador === 1){
        mayor = resultado;
        menor = resultado;
        nombreMayor = campo1;
        nombreMenor = campo1;
    } else{
        if(resultado > mayor){
            mayor = resultado;
            nombreMayor = campo1;
        }

        if(resultado < menor){
            menor = resultado;
            nombreMenor = campo1;
        }
    }

    const fila = document.createElement('tr');

    fila.innerHTML = `
        <td>${contador}</td>
        <td>${campo1}</td>
        <td>${campo2}</td>
        <td>${campo3}</td>
        <td>${resultado.toFixed(2)}</td>
    `;

    detalle.appendChild(fila);

    const general = acumulador / contador;

    lblTotal.textContent = contador;
    lblGeneral.textContent = general.toFixed(2);
    lblMayor.textContent = `${nombreMayor} - ${mayor.toFixed(2)}`;
    lblMenor.textContent = `${nombreMenor} - ${menor.toFixed(2)}`;

    limpiar();
}

function limpiar(){
    txtCampo1.value = "";
    txtCampo2.value = "";
    txtCampo3.value = "";
    txtCampo1.focus();
}