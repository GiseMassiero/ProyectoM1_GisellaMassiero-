const palette = document.getElementById("palette");
const btnGenerar = document.getElementById("btnGenerar");
const toast = document.getElementById("toast");

/* BOTONES */
const botonesCantidad =
  document.querySelectorAll("#cantidad .option-btn");

const botonesFormato =
  document.querySelectorAll("#formato .option-btn");


let cantidadSeleccionada = 6;
let formatoSeleccionado = "HEX";

/*creo una variable que comienza siendo una lista vacía*/
let paletaGuardada = [];


/*recorro mi lista de botones*/
botonesCantidad.forEach(btn => {

/*le agrego un evento al botón, un click*/
  btn.addEventListener("click", () => {

    /*los recorro y les quito la clase activo*/
    botonesCantidad.forEach(b =>
      b.classList.remove("active")
    );

/*el botón clickeado es el activo*/
    btn.classList.add("active");

/*guardo el valor del boton*/    
    cantidadSeleccionada =
      Number(btn.dataset.value);
  });
});

/* FORMATO de botones */

botonesFormato.forEach(btn => {

  btn.addEventListener("click", () => {

    botonesFormato.forEach(b =>
      b.classList.remove("active")
    );

    btn.classList.add("active");

    formatoSeleccionado = btn.dataset.value;
  });
});

/* RGB */

function generarRGB(){

  return {
    r: Math.floor(Math.random() * 256),
    g: Math.floor(Math.random() * 256),
    b: Math.floor(Math.random() * 256)
  };
}

/* HEX */

function rgbToHex(r,g,b){

/*creo una mini función auxiliar para convertir un numero decimal en hexadecimal*/
  const toHex = (n) =>
    n.toString(16).padStart(2,"0");

/*muestro los valores hexadecimales*/
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

/* Passo de rgb a HSL */

function rgbToHsl(r,g,b){

  r/=255; g/=255; b/=255;

/*busco máximos y mínimos*/
  const max = Math.max(r,g,b);
  const min = Math.min(r,g,b);

  let h,s,l;

  l = (max+min)/2;
/*si ambos son iguales es GRIS*/
  if(max === min){

    h = s = 0;


  } else {
/*si no es gris calculamos la saturación*/
    const d = max - min;

    s = l > 0.5
      ? d/(2-max-min)
      : d/(max+min);

/*reviso cual color es el más dominante*/
    switch(max){
/*calculo el tono rojo, evitando numeros negativos*/
      case r:
        h = (g-b)/d + (g < b ? 6 : 0);
      break;

      case g:
        h = (b-r)/d + 2;
      break;

      case b:
        h = (r-g)/d + 4;
      break;
    }

  /*calculo el tono, divido por 6 para dejar el valor entre 0 y 1*/
    h /= 6;
  }

  return `hsl(${Math.round(h*360)}, ${Math.round(s*100)}%, ${Math.round(l*100)}%)`;
}

/* TOAST */

function mostrarToast(mensaje){

  const toastText =
    toast.querySelector(".toast-text");

  toastText.textContent = mensaje;

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 1500);

}

/* PALETA */

function crearPaleta(){
/*vacío la paleta para generar una nueva*/
  palette.innerHTML = "";

/*guardo el número elegido por el usuario*/
  const total = cantidadSeleccionada;

  for(let i=0; i<total; i++){

    let color;

    /* mantengo el color si hay alguno bloqueado */
    if(paletaGuardada[i] && paletaGuardada[i].locked){

      color = paletaGuardada[i];

/*si no está bloqueado genero un color nuevo*/
    } else {

      const { r,g,b } = generarRGB();

      const hex = rgbToHex(r,g,b);
      const hsl = rgbToHsl(r,g,b);

/*guardo la información del color*/
      color = {
        hex,
        hsl,
        locked:false
      };
    }

/*si el usuario elige hex, muestra hex, sino hsl*/
    const principal =
      formatoSeleccionado === "HEX"
      ? color.hex
      : color.hsl;

//creo un nuevo elemento en el DOM
    const card = document.createElement("article");

//le aplico estilos en css
    card.classList.add("card");

    if(color.locked){
      card.classList.add("locked");
    }

    card.style.background = color.hex;

    /* HTML */
    card.innerHTML = `
      <div class="info">

        <div class="main-code copy-area"> ${principal} </div>

        <button class="lock-btn">${color.locked ? "🔓" : "🔒"} </button>

        <div class="code">HEX: ${color.hex} </div>

        <div class="code"> HSL: ${color.hsl} </div>

      </div>
    `;

    /* Copiar color */
    card.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(principal);
        mostrarToast("Color copiado ✔");
      } catch (err) {
        mostrarToast("No se pudo copiar 😢");
      }
    });
  

    /* BLOQUEAR */
    const lockBtn = card.querySelector(".lock-btn");

    lockBtn.addEventListener("click", (e) => {

      e.stopPropagation();

      color.locked = !color.locked;
      card.classList.toggle("locked");
      if(color.locked){

        mostrarToast("Color bloqueado 🔒");

      } else {

        mostrarToast("Color desbloqueado 🔓");

      }

    });
    paletaGuardada[i] = color;

    palette.appendChild(card);
  }
}

/* BOTÓN */

btnGenerar.addEventListener("click", crearPaleta);

/* INICIO */

crearPaleta();
