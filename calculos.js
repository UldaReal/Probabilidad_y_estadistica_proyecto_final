
/**
 * urlParams: los parametros de la url
 * temaId: el numId del tema
 * TOTAL_TEMAS: el numero total de temas, constante
 * 
 * Explicacion:
 * el url usa la funcion para buscar precisamente los parametros de la
 * url actual, los busca y los encuentra, para obtener el id del tema
 * se obtiene siempre como un string, debemos castearlo para convertirlo
 * a un entero y poder usarlo como numero
 */
const urlParams = new URLSearchParams(window.location.search);
const temaId = parseInt(urlParams.get('id'));
const TOTAL_TEMAS = 11;
/**
 * datos.json: archivo con los datos
 * data: es el archivo json valido
 * infoTema: es la informacion del tema por bloques (en total 11 bloques)
 * 
 * Explicacion:
 * El programa busca...
 */
fetch('datos.json')
    .then(response => response.json())
    .then(data => {
        const infoTema = data.find(t => t.id === temaId);
        if (infoTema) {
            renderizarPagina(infoTema);
            configurarNavegacion();
        } else {
            document.body.innerHTML = "<div class='container'><h1>Tema no encontrado</h1><a href='index.html'>Volver al inicio</a></div>";
        }
    })
    .catch(err => console.error("Error cargando base de datos JSON:", err));

/**
 * datos: Es el bloque de objeto JSON del tema actual que se va a mostrar.
 * * Explicación:
 * Esta función se encarga de colocar toda la información
 * en las etiquetas HTML correspondientes. Al final, evalúa el ID del tema
 * mediante un switch para decidir qué programa debe cargar.
 */
function renderizarPagina(datos) {
    document.title = datos.tema;
    document.getElementById('titulo-tema').innerText = datos.tema;
    document.getElementById('definicion').innerText = datos.definicion;
    document.getElementById('formula').innerText = datos.formula;
    document.getElementById('formula-info').innerText = datos.formulaInfo;
    document.getElementById('ejemplo1').innerText = datos.ejemplo1;
    document.getElementById('ejemplo2').innerText = datos.ejemplo2;
    document.getElementById('programa-info').innerText = datos.programaInfo;
    const contenedor = document.getElementById('interface-dinamica');
    const resultado = document.getElementById('resultado-programa');
    switch (parseInt(datos.id)) {
        case 1:  loadTema1(contenedor, resultado);  break;
        case 2:  loadTema2(contenedor, resultado);  break;
        case 3:  loadTema3(contenedor, resultado);  break;
        case 4:  loadTema4(contenedor, resultado);  break;
        case 5:  loadTema5(contenedor, resultado);  break;
        case 6:  loadTema6(contenedor, resultado);  break;
        case 7:  loadTema7(contenedor, resultado);  break;
        case 8:  loadTema8(contenedor, resultado);  break;
        case 9:  loadTema9(contenedor, resultado);  break;
        case 10: loadTema10(contenedor, resultado); break;
        case 11: loadTema11(contenedor, resultado); break;
    }
}

/**
 * btnAnterior: Boton para retroceder.
 * btnSiguiente: Boton para avanzar.
 * * Explicación:
 * Calcula las rutas de navegación restando o sumando 1 al ID actual.
 * Si estamos en el primer tema, bloquea el botón anterior. si estamos en el último (11),
 * bloquea el botón siguiente.
 */
function configurarNavegacion() {
    const btnAnterior = document.getElementById('btn-anterior');
    const btnSiguiente = document.getElementById('btn-siguiente');

    if (temaId > 1) {
        btnAnterior.href = `tema.html?id=${temaId - 1}`;
    } else {
        btnAnterior.classList.add('desactivado');
    }
    if (temaId < TOTAL_TEMAS) {
        btnSiguiente.href = `tema.html?id=${temaId + 1}`;
    } else {
        btnSiguiente.classList.add('desactivado');
    }
}

/**
 * iN: Input de rango (slider) para el espacio muestral.
 * vN: Etiqueta de texto que muestra el valor numérico en tiempo real.
 * * Explicación:
 * Calcula la probabilidad básica de un único suceso dividiendo 1 entre el número total 
 * de casos del espacio muestral, actualizándose cada vez que el usuario mueve el slider.
 */
function loadTema1(contenedor, resultado) {
    contenedor.innerHTML =
        `<label>¿Cuántos objetos o resultados posibles hay en total?: <strong><span id="v-n">50</span></strong></label><br>
    <input type="range" id="i-n" min="2" max="100" value="50" style="width:100%;">`;
    const iN = document.getElementById('i-n');
    const vN = document.getElementById('v-n');

    function calc() {
        vN.innerText = iN.value;
        let p = (1 / parseInt(iN.value)) * 100;
        resultado.innerHTML = ` Si buscas un único resultado específico entre un grupo de <strong>${iN.value}</strong> opciones, tu oportunidad de acertar es del <strong>${p.toFixed(2)}%</strong>. Esto equivale a tener una sola oportunidad de ganar.`;
    }
    iN.addEventListener('input', calc);
    calc();
}

/**
 * elegido: El valor numérico de la carta que el usuario coloca  (1 al 13).
 * realCard: El valor de la carta que el sistema saca al azar usando un número entero aleatorio.
 * * Explicación:
 * Genera de forma aleatoria una carta de una baraja de 52 naipes y evalúa si coincide 
 * con la ingresada por el usuario.
 */
function loadTema2(contenedor, resultado) {
    contenedor.innerHTML = `
            <label>Elige un número de carta (Del 1 al 13): </label>
            <input type="number" id="card-val" min="1" max="13" value="1" style="width:60px;">
            <button id="btn-draw" style="margin-left:10px;">Sacar Carta</button>
        `;
    document.getElementById('btn-draw').addEventListener('click', () => {
        const elegido = parseInt(document.getElementById('card-val').value);
        if (elegido < 1 || elegido > 13 || isNaN(elegido)) return alert("Elige un número entre 1 y 13");

        const realCard = Math.floor(Math.random() * 13) + 1;
        const palos = ["♠️", "♥️", "♦️", "♣️"];
        const paloRand = palos[Math.floor(Math.random() * 4)];

        let exito = (elegido === realCard);
        resultado.innerHTML = `
                <div style="font-size:1.3rem; margin:10px 0;">Salió la carta: <strong>${realCard} ${paloRand}</strong></div>
                <div>${exito ? "🎉 ¡Qué suerte! Le atinaste al valor exacto." : `❌ No salió tu número. En una baraja de 52 cartas hay 4 cartas con el número ${elegido}. Tu probabilidad real de ganarle a la baraja era de solo <strong>7.69%</strong>.`}</div>
            `;
    });
}

/**
 * ir / ia: Sliders para definir la cantidad de bolas rojas y azules.
 * tot: El total de bolas sumadas dentro de la urna virtual.
 * * Explicación:
 * Al buscar que ocurra el evento "Sacar una bola Roja O Azul", se combinan las opciones 
 * y se calcula el resultado.
 */
function loadTema3(contenedor, resultado){
    contenedor.innerHTML = `
            <label>Bolas Rojas (Criterio A): <span id="v-r">5</span></label> <input type="range" id="i-r" min="0" max="20" value="5"><br>
            <label>Bolas Azules (Criterio B): <span id="v-a">5</span></label> <input type="range" id="i-a" min="0" max="20" value="5">
            <p>💡 <em>Buscamos un evento compuesto: ganar si sacas una bola <strong>Roja O Azul</strong>.</em></p>
        `;
        const ir = document.getElementById('i-r');
        const ia = document.getElementById('i-a');
        function calcComp() {
            document.getElementById('v-r').innerText = ir.value;
            document.getElementById('v-a').innerText = ia.value;
            let r = parseInt(ir.value);
            let a = parseInt(ia.value);
            let tot = r + a;
            if (tot === 0) { resultado.innerHTML = "Introduce al menos una bola en la urna."; return; }
            let p = ((r + a) / tot) * 100;
            resultado.innerHTML = `Como te sirve cualquiera de los dos colores, tienes <strong>${r + a}</strong> cartas de triunfo de un total de <strong>${tot}</strong> opciones dentro de la caja. Tu probabilidad es del <strong>${p.toFixed(0)}%</strong>.`;
        }
        ir.addEventListener('input', calcComp);
        ia.addEventListener('input', calcComp);
        calcComp();
}

/**
 * pa / pb: Probabilidades de que ocurra el evento A o el evento B de forma individual.
 * pi: La intersección (personas que cumplen con ambas condiciones al mismo tiempo).
 * * Explicación:
 * Aplica la regla aditiva clásica quitando la intersección para evitar datos duplicados.
 * la intersección jamás puede superar la probabilidad individual.
 */
function loadTema4(contenedor, resultado){
    contenedor.innerHTML = `
            <label>Probabilidad de A (ej. Gustar el Café): <span id="v-pa">50%</span></label> <input type="range" id="i-pa" min="0" max="1" step="0.05" value="0.50"><br>
            <label>Probabilidad de B (ej. Gustar el Té): <span id="v-pb">40%</span></label> <input type="range" id="i-pb" min="0" max="1" step="0.05" value="0.40"><br>
            <label>Gente que le gustan AMBOS (Intersección): <span id="v-pinter">10%</span></label> <input type="range" id="i-pinter" min="0" max="1" step="0.05" value="0.10">
        `;
        const ipa = document.getElementById('i-pa');
        const ipb = document.getElementById('i-pb');
        const ipi = document.getElementById('i-pinter');
        function calcAdi() {
            let pa = parseFloat(ipa.value);
            let pb = parseFloat(ipb.value);
            let pi = parseFloat(ipi.value);
            if (pi > pa) { pi = pa; ipi.value = pi; }
            if (pi > pb) { pi = pb; ipi.value = pi; }
            document.getElementById('v-pa').innerText = (pa * 100) + "%";
            document.getElementById('v-pb').innerText = (pb * 100) + "%";
            document.getElementById('v-pinter').innerText = (pi * 100) + "%";
            let uni = pa + pb - pi;
            resultado.innerHTML = `Para saber cuánta gente toma café o té, sumamos ambos grupos (${(pa * 100)}% + ${(pb * 100)}%), pero debemos <strong>restar</strong> al ${(pi * 100)}% que toma ambos para no contarlos dos veces. Total: <strong>${(uni * 100).toFixed(0)}%</strong>.`;
        }
        [ipa, ipb, ipi].forEach(el => el.addEventListener('input', calcAdi));
        calcAdi();
}

/**
 * a / b: Alumnos asignados a fútbol o baloncesto.
 * ab: Alumnos duplicados que juegan ambos deportes.
 * n: rotal del salón.
 * * Explicación:
 * Aplica la regla con números enteros reales ingresados por el usuario.
 * Cuenta con un validador que dispara alertas si los datos no funcionan.
 */
function loadTema5(contenedor, resultado){
    contenedor.innerHTML = `
            <label>Alumnos que juegan Fútbol: </label> <input type="number" id="num-a" value="20" style="width:50px;"><br><br>
            <label>Alumnos que juegan Basket: </label> <input type="number" id="num-b" value="15" style="width:50px;"><br><br>
            <label>Alumnos que juegan AMBOS deportes: </label> <input type="number" id="num-ab" value="5" style="width:50px;"><br><br>
            <label>Total de alumnos en el salón: </label> <input type="number" id="num-n" value="40" style="width:60px;"><br>
            <button id="btn-c2" style="margin-top:15px;">Calcular cuántos hacen deporte</button>
        `;
        document.getElementById('btn-c2').addEventListener('click', () => {
            let a = parseInt(document.getElementById('num-a').value);
            let b = parseInt(document.getElementById('num-b').value);
            let ab = parseInt(document.getElementById('num-ab').value);
            let n = parseInt(document.getElementById('num-n').value);
            if (ab > a || ab > b || (a + b - ab) > n) return alert("Los alumnos que juegan ambos no pueden superar al total de un deporte, ni el total superar al salón.");
            let deportistas = a + b - ab;
            let p = (deportistas / n) * 100;
            resultado.innerHTML = `Hay <strong>${deportistas}</strong> alumnos únicos que practican al menos un deporte (${a} + ${b} - ${ab} repetidos). La probabilidad de elegir a uno al azar que haga deporte es de <strong>${p.toFixed(1)}%</strong>.`;
        });
}

/**
 * ab, ac, bc: Intersecciones de parejas de canales.
 * abc: Intersección triple (audiencia compartida en los tres canales al mismo tiempo).
 * * Explicación:
 * Ejecuta la fórmula de adición de 3 conjuntos. Suma las audiencias individuales, 
 * limpia las duplicidades de parejas
 */
function loadTema6(contenedor, resultado){
    contenedor.innerHTML = `
            <p>Porcentajes de personas que ven canales de TV:</p>
            Ver Canal A: <input type="number" id="t-a" value="50" style="width:50px;">% | 
            Ver Canal B: <input type="number" id="t-b" value="40" style="width:50px;">% | 
            Ver Canal C: <input type="number" id="t-c" value="30" style="width:50px;">%<br><br>
            <p>Porcentajes que ven cruces dobles de canales:</p>
            Ven A y B: <input type="number" id="t-ab" value="15" style="width:50px;">% | 
            Ven A y C: <input type="number" id="t-ac" value="10" style="width:50px;">% | 
            Ven B y C: <input type="number" id="t-bc" value="10" style="width:50px;">%<br><br>
            Ven los TRES canales (A, B y C): <input type="number" id="t-abc" value="5" style="width:50px;">%<br>
            <button id="btn-c3" style="margin-top:15px;">Calcular audiencia total</button>
        `;
        document.getElementById('btn-c3').addEventListener('click', () => {
            let a = parseFloat(document.getElementById('t-a').value);
            let b = parseFloat(document.getElementById('t-b').value);
            let c = parseFloat(document.getElementById('t-c').value);
            let ab = parseFloat(document.getElementById('t-ab').value);
            let ac = parseFloat(document.getElementById('t-ac').value);
            let bc = parseFloat(document.getElementById('t-bc').value);
            let abc = parseFloat(document.getElementById('t-abc').value);

            let res = a + b + c - ab - ac - bc + abc;
            resultado.innerHTML = `La probabilidad de que una persona vea al menos uno de los tres canales es del <strong>${res.toFixed(1)}%</strong>. <br><small>Explicación: Sumamos los individuales, restamos los cruces dobles para limpiar duplicados, y volvemos a sumar el centro triple que se borró por error.</small>`;
        });
}

/**
 * s1, s2, s3, s4: Los bloques calculados de sumatorias del principio de inclusión-exclusión.
 * * Explicación:
 * Resuelve la probabilidad de falla en sistemas mecánicos concurrentes de 4 variables,
 * alternando la suma y resta de interacciones
 */
function loadTema7(contenedor, resultado){
    contenedor.innerHTML = `
            <p>Imagina que analizamos fallas en 4 piezas de un carro de forma masiva:</p>
            <label>Paso 1: Sumar fallas individuales: </label> <input type="number" id="s1" value="80" style="width:50px;">%<br>
            <label>Paso 2: Restar fallas en parejas de piezas: </label> <input type="number" id="s2" value="30" style="width:50px;">%<br>
            <label>Paso 3: Sumar fallas en tríos de piezas: </label> <input type="number" id="s3" value="10" style="width:50px;">%<br>
            <label>Paso 4: Restar fallas concurrentes en las 4 piezas: </label> <input type="number" id="s4" value="2" style="width:50px;">%<br>
            <button id="btn-c4" style="margin-top:15px;">Calcular probabilidad de falla global</button>
        `;
        document.getElementById('btn-c4').addEventListener('click', () => {
            let s1 = parseFloat(document.getElementById('s1').value);
            let s2 = parseFloat(document.getElementById('s2').value);
            let s3 = parseFloat(document.getElementById('s3').value);
            let s4 = parseFloat(document.getElementById('s4').value);
            let r4 = s1 - s2 + s3 - s4;
            resultado.innerHTML = `El riesgo total de que el carro presente al menos una falla es de: ${s1}% - ${s2}% + ${s3}% - ${s4}% = <strong>${r4.toFixed(1)}%</strong>.`;
        });
}

/**
 * cPb: Probabilidad del evento condicionante B (que el día esté nublado).
 * cPab: Probabilidad de que se cumplan las dos cosas juntas (nublado y lluvioso).
 * * Explicación:
 * Calcula la probabilidad condicional P(A|B) simulando una reducción.
 * Al asumir que la condición B ya sucedió, el universo se limita a ese porcentaje.
 */
function loadTema8(contenedor, resultado){
    contenedor.innerHTML = `
            <label>¿Qué tan común es que el cielo esté nublado? P(B): <strong><span id="v-cond-pb">50%</span></strong></label><br>
            <input type="range" id="cond-pb" min="0.1" max="1" step="0.05" value="0.50" style="width:100%;"><br><br>
            <label>¿Qué tan común es que esté nublado Y ADEMÁS llueva? P(A ∩ B): <strong><span id="v-cond-pab">20%</span></strong></label><br>
            <input type="range" id="cond-pab" min="0" max="1" step="0.05" value="0.20" style="width:100%;">
        `;
        const cPb = document.getElementById('cond-pb');
        const cPab = document.getElementById('cond-pab');
        function calcCond() {
            let pb = parseFloat(cPb.value);
            let pab = parseFloat(cPab.value);
            if (pab > pb) { pab = pb; cPab.value = pab; }

            document.getElementById('v-cond-pb').innerText = (pb * 100) + "%";
            document.getElementById('v-cond-pab').innerText = (pab * 100) + "%";

            let pcond = (pab / pb) * 100;
            resultado.innerHTML = `Si te asomas a la ventana y <strong>ya viste que está nublado</strong>, tu mundo se reduce solo a los días nublados. La probabilidad de que termine lloviendo es de <strong>${pcond.toFixed(0)}%</strong>.`;
        }
        cPb.addEventListener('input', calcCond);
        cPab.addEventListener('input', calcCond);
        calcCond();
}

/**
 * val: Porcentaje de intersección capturado desde la caja de texto.
 * * Explicación:
 * Demostración del concepto disjunto. Si el usuario ingresa un valor diferente a 0
 * en la coincidencia, el sistema bloquea el cálculo para demostrar que dos eventos mutuamente 
 * excluyentes (como las dos caras de una moneda) jamás pueden pasar a la vez.
 */
function loadTema9(contenedor, resultado){
    contenedor.innerHTML = `
            <p>Intentemos hacer trampa: Digamos que lanzas una moneda. ¿Cuál es la probabilidad de que caiga Cara Y Cruz a la vez?</p>
            <label>Forzar coincidencia (Intersección): </label>
            <input type="number" id="disj-inter" value="0" style="width:50px;"> %
            <button id="btn-disj" style="margin-left:10px;">¿Es posible?</button>
        `;
        document.getElementById('btn-disj').addEventListener('click', () => {
            const val = parseFloat(document.getElementById('disj-inter').value);
            if (val !== 0) {
                resultado.innerHTML = `<span style="color:#c0392b;">❌ <strong>¡Imposible!</strong> No puedes forzar un porcentaje. Si la moneda cae cara, físicamente bloquea la cruz. Son mutuamente excluyentes, por lo que su coincidencia siempre es 0%.</span>`;
            } else {
                resultado.innerHTML = `<span style="color:#27ae60;">🎉 <strong>¡Exacto!</strong> Al ser imposible que pasen juntos, la probabilidad de que caiga Cara O Cruz es simplemente sumar sus partes de forma directa: 50% + 50% = 100%.</span>`;
            }
        });
}

/**
 * pa: Probabilidad de que suceda el primer evento (comprar consola).
 * pba: Probabilidad condicionada del segundo evento (comprar un juego dado que ya tiene la consola).
 * * Explicación:
 * Aplica la regla general de multiplicación para calcular la probabilidad de que ocurran 
 * dos eventos uno tras otro.
 */
function loadTema10(contenedor, resultado){
    contenedor.innerHTML = `
            <label>Probabilidad de que un cliente compre una consola P(A): </label> <input type="number" id="m-pa" value="0.2" step="0.1" style="width:50px;"><br><br>
            <label>Sabiendo que compró la consola, probabilidad de que compre un juego P(B|A): </label> <input type="number" id="m-pba" value="0.7" step="0.1" style="width:50px;"><br>
            <button id="btn-m1" style="margin-top:15px;">Calcular probabilidad de venta doble</button>
        `;
        document.getElementById('btn-m1').addEventListener('click', () => {
            let pa = parseFloat(document.getElementById('m-pa').value);
            let pba = parseFloat(document.getElementById('m-pba').value);
            let inter = pa * pba * 100;
            resultado.innerHTML = `La probabilidad de que un cliente entre y se lleve ambas cosas (Consola Y Juego) en su carrito es del <strong>${inter.toFixed(1)}%</strong>. <br><small>Multiplicamos la probabilidad del primer paso por el filtro del segundo paso.</small>`;
        });
}

/**
 * conReemplazo: Booleano que lee los inputs de tipo radio para saber si la carta regresa al mazo.
 * p1 / p2: Los palos aleatorios asignados a la primera y segunda carta extraída.
 * probTeorica: El cálculo exacto que cambia según el tamaño cambiante del mazo.
 * * Explicación:
 * Experimento aleatorio que muestra la diferencia real entre eventos dependientes e 
 * independientes. Si no hay reemplazo, altera el mazo reduciendo el espacio muestral a 51 cartas 
 * y las opciones del palo a 12 para la segunda extracción.
 */
function loadTema11(contenedor, resultado){
    contenedor.innerHTML = `
            <label><strong>¿Cómo quieres jugar?</strong></label><br><br>
            <input type="radio" id="rep-no" name="reemplazo" value="sin" checked> <label for="rep-no"><strong>Sin regresar la carta:</strong> El mazo se reduce (Afecta el siguiente evento)</label><br><br>
            <input type="radio" id="rep-si" name="reemplazo" value="con"> <label for="rep-si"><strong>Regresando la carta:</strong> El mazo se queda igual (Independiente)</label><br><br>
            <button id="btn-draw-multi">Extraer 2 cartas seguidas</button>
        `;
        document.getElementById('btn-draw-multi').addEventListener('click', () => {
            const conReemplazo = document.getElementById('rep-si').checked;
            const palos = ["♠️", "♥️", "♦️", "♣️"];

            let p1 = palos[Math.floor(Math.random() * 4)];
            let p2 = palos[Math.floor(Math.random() * 4)];

            let mismoPalo = (p1 === p2);
            let probTeorica = conReemplazo ? (13 / 52 * 13 / 52 * 4) * 100 : (13 / 52 * 12 / 51 * 4) * 100;

            resultado.innerHTML = `
                <div style="font-size:1.2rem; margin:10px 0;">Sacaste primero: <strong>${p1}</strong> y luego: <strong>${p2}</strong></div>
                <div>${mismoPalo ? "🎉 ¡Increíble! Coincidieron los palos." : "❌ Salieron diferentes."}</div>
                <hr style="border:0; border-top:1px dashed #ccc; margin:10px 0;">
                <p style="font-size:0.9rem; color:#555;">
                    ${conReemplazo ?
                    `Como regresaste la primera carta, la segunda extracción volvió a tener 13 cartas de 52 disponibles. La probabilidad de lograr esto era del <strong>25.00%</strong>.` :
                    `Al quedarte con la primera carta en la mano, para la segunda ronda solo quedaban 12 cartas de ese palo en un mazo reducido de 51 cartas. Al haber menos opciones, tu probabilidad teórica cayó al <strong>23.53%</strong>.`}
                </p>
            `;
        });
}