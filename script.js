const palette = document.getElementById("palette");
const btnGenerar = document.getElementById("btnGenerar");
const toast = document.getElementById("toast");

/* BOTONES */
const botonesCantidad =
  document.querySelectorAll("#cantidad .option-btn");

const botonesFormato =
  document.querySelectorAll("#formato .option-btn");

/* ESTADO */
let cantidadSeleccionada = 6;
let formatoSeleccionado = "HEX";

/* 🔒 ESTADO DE BLOQUEO */
let paletaGuardada = [];
/* EVENTOS BOTONES CANTIDAD */

botonesCantidad.forEach(btn => {
  btn.addEventListener("click", () => {

    botonesCantidad.forEach(b =>
      b.classList.remove("active")
    );

    btn.classList.add("active");
    cantidadSeleccionada =
      Number(btn.dataset.value);
  });
});

/* EVENTOS BOTONES FORMATO */

botonesFormato.forEach(btn => {
  btn.addEventListener("click", () => {

    botonesFormato.forEach(b =>
      b.classList.remove("active")
    );

    btn.classList.add("active");
    formatoSeleccionado =
      btn.dataset.value;
  });
});

/* GENERAR RGB */

function generarRGB(){

  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  return { r, g, b };
}

/* RGB → HEX */

function rgbToHex(r, g, b){

  const toHex = (n) =>
    n.toString(16).padStart(2, "0");

  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

/* RGB → HSL */
//convierto un color "rojo,verde y azul" a HSL
function rgbToHsl(r, g, b){

  r /= 255;
  g /= 255;
  b /= 255;

//busco extremos
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);

  let h, s, l;
//luminosidad:calculamos que tan claro u oscuro es el color
  l = (max + min) / 2;

//si todos los colores son iguales=es GRIS, entonces no hay tono ni saturación
  if(max === min){
    h = s = 0;

  } else {
//pero si no es gris
    const d = max - min;
//definimos que tan intenso es el color
    s = l > 0.5
      ? d / (2 - max - min)
      : d / (max + min);

    switch(max){
//caso: rojo
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
      break;
//caso: verde
      case g:
        h = (b - r) / d + 2;
      break;
//caso: azul
      case b:
        h = (r - g) / d + 4;
      break;
    }
// lo convierto a rango 0-1 para pasarlo a grados
    h /= 6;
  }

  h = Math.round(h * 360);
  s = Math.round(s * 100);
  l = Math.round(l * 100);

  return `hsl(${h}, ${s}%, ${l}%)`;
}

/* TOAST */

function mostrarToast(){

  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 1500);
}

/* CREAR PALETA */

function crearPaleta(){
//elimino los colores anteriores
  palette.innerHTML = "";

  const total = cantidadSeleccionada;

  //le indico que repita tantas veces como se quiera
  for(let i = 0; i < total; i++){

    let color;

    /* 🔒 si existe color bloqueado lo reutilizo */
    if(paletaGuardada[i] && paletaGuardada[i].locked){

      color = paletaGuardada[i];

    } else {
//si el color no está bloqueado creo uno nuevo
      const { r, g, b } = generarRGB();

      const hex = rgbToHex(r, g, b);
      const hsl = rgbToHsl(r, g, b);

      color = {
        hex,
        hsl,
        locked: false
      };
    }
//muestro los valores y el codigo de cada color
    const principal =
      formatoSeleccionado === "HEX"
      ? color.hex
      : color.hsl;

//creo un nuevo elemento en el DOM
    const card = document.createElement("article");

//le aplico estilos en css
    card.classList.add("card");

//si está bloqueado muestra el candado
    if(color.locked){
      card.classList.add("locked");
    }

    card.style.background = color.hex;
//muestro el contenido de la tarjeta
    card.innerHTML = `
      <div class="info">

        <div class="main-code">
          ${principal}
        </div>

        <div class="code">
          HEX: ${color.hex}
        </div>

        <div class="code">
          HSL: ${color.hsl}
        </div>

      </div>
    `;

    /* CLICK BLOQUEO */

    card.addEventListener("click", () => {

      navigator.clipboard.writeText(principal);
      mostrarToast();

      color.locked = !color.locked;

      card.classList.toggle("locked");
    });

    paletaGuardada[i] = color;

    palette.appendChild(card);
  }
}

/* BOTÓN GENERAR */

btnGenerar.addEventListener("click", crearPaleta);

/* INICIO */

crearPaleta();