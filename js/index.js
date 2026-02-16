class Arma {
  constructor(nombre, categoria, poderDanio, sonidoArma) {
    this.nombre = nombre;
    this.categoria = categoria;
    this.poderDanio = poderDanio;
    this.sonidoArma = sonidoArma
  }

  verInfoArma() {
    return `El arma ${this.nombre} de la categoria ${this.categoria} tiene un poder de daño de ${this.poderDanio}`;
  }
}

class Persona {
  constructor(nombre, nacionalidad, edad) {
    this.nombre = nombre;
    this.nacionalidad = nacionalidad;
    this.edad = edad;
  }

  verInfoPersona() {
    return `${this.nombre} es ${this.nacionalidad} y tiene ${this.edad} años`;
  }
}

class Luchador extends Persona {
  constructor(nombre, nacionalidad, edad, alias, armas, esHeroe, imagen, avatar, colorNombre) {
    super(nombre, nacionalidad, edad);
    this.alias = alias;
    this.armas = armas;
    this.esHeroe = esHeroe;
    this.vida = 500;
    this.imagen = imagen;
    this.avatar = avatar
    this.colorNombre = colorNombre
  }

  atacar(oponente, arma) {
    oponente.vida -= arma.poderDanio;

    const audio = new Audio(arma.sonidoArma)
    audio.play()

    return `
      <span style="color: ${this.colorNombre}" class='mensaje-name'>${this.alias}</span> atacó a <span style="color: ${oponente.colorNombre}" class='mensaje-name'>${oponente.alias}</span> con ${arma.nombre} y le restó ${arma.poderDanio} puntos de vida quedando con ${oponente.vida} energía...
    `
  }

  recargarVida(){
    this.vida = 500
  }
}

const inventarioArmas = [
  { nombre: "Neon Cutter", categoria: "plasma", poderDanio: 92, sonidoArma: '../sounds/neon-cutter.mp3' },
  { nombre: "Plasma Bolt", categoria: "plasma", poderDanio: 78, sonidoArma: '../sounds/plasma-bolt.mp3' },
  { nombre: "Core Blast", categoria: "explosivos", poderDanio: 95, sonidoArma: '../sounds/core-blast.mp3' },
  { nombre: "Power Mallet", categoria: "impacto", poderDanio: 88, sonidoArma: '../sounds/power-mallet.mp3' },
  { nombre: "Volst Disc", categoria: "proyectil", poderDanio: 82, sonidoArma: '../sounds/volst-disc.mp3' },
  { nombre: "Ultra Combo", categoria: "especial", poderDanio: 99, sonidoArma: '../sounds/ultra-combo.mp3' },
  { nombre: "Synth Katana", categoria: "filo", poderDanio: 89, sonidoArma: '../sounds/synth-katana.mp3' },
  { nombre: "Echo Blast", categoria: "sonico", poderDanio: 75, sonidoArma: '../sounds/echo-blast.mp3' },
  { nombre: "Arc Shield", categoria: "defensivo", poderDanio: 80, sonidoArma: '../sounds/arc-shield.mp3' },
  { nombre: "Shadow Axe", categoria: "sombras", poderDanio: 88, sonidoArma: '../sounds/shadow-axe.mp3' },
  { nombre: "Corruptor Pist", categoria: "quimico", poderDanio: 75, sonidoArma: '../sounds/corruptor-pist.mp3' },
  { nombre: "Void Breach", categoria: "colapso", poderDanio: 99, sonidoArma: '../sounds/void-breach.mp3' },
  { nombre: "Venom Blade", categoria: "veneno", poderDanio: 80, sonidoArma: '../sounds/venom-blade.mp3' },
  { nombre: "Shadow Canon", categoria: "sombras", poderDanio: 90, sonidoArma: '../sounds/shadow-canon.mp3' },
  { nombre: "Dragon Spiral", categoria: "fuego", poderDanio: 95, sonidoArma: '../sounds/dragon-spiral.mp3' },
  { nombre: "Void Saber", categoria: "filo", poderDanio: 85, sonidoArma: '../sounds/void-saber.mp3' },
  { nombre: "Hunter Drone", categoria: "tecnologia", poderDanio: 70, sonidoArma: '../sounds/hunter-drone.mp3' },
  { nombre: "Gravity Well", categoria: "gravitacional", poderDanio: 99, sonidoArma: '../sounds/hunter-drone.mp3' },
];

const classArma = inventarioArmas.map(({ nombre, categoria, poderDanio, sonidoArma }) => {
  return new Arma(nombre, categoria, poderDanio, sonidoArma);
});

const plantelLuchadores = [
  {
    nombre: "Kaelen Sterling",
    nacionalidad: "Japan",
    edad: 44,
    alias: "The Glitch Hunter",
    armas: [classArma[0], classArma[1], classArma[2]],
    esHeroe: true,
    imagen: "../images/heroe1.png",
    avatar: '../images/heroe1-avatar.png',
    colorNombre: '#ff00d7'
    
  },
  {
    nombre: "Tess Tanaka",
    nacionalidad: "EEUU",
    edad: 43,
    alias: "The Level Master",
    armas: [classArma[3], classArma[4], classArma[5]],
    esHeroe: true,
    imagen: "../images/heroe2.png",
    avatar: '../images/heroe2-avatar.png',
    colorNombre: '#ff00d7'
  },
  {
    nombre: "Ren Nakamura",
    nacionalidad: "Germany",
    edad: 43,
    alias: "The Synth Haster",
    armas: [classArma[6], classArma[7], classArma[8]],
    esHeroe: true,
    imagen: "../images/heroe3.png",
    avatar: '../images/heroe3-avatar.png',
    colorNombre: '#ff00d7'
  },
  {
    nombre: "Malakar Volkov",
    nacionalidad: "Russia",
    edad: 43,
    alias: "The Shadow King",
    armas: [classArma[9], classArma[10], classArma[11]],
    esHeroe: false,
    imagen: "../images/villain1.png",
    avatar: '../images/villain1-avatar.png',
    colorNombre: '#e2462c'
  },
  {
    nombre: "Malice Viper",
    nacionalidad: "China",
    edad: 43,
    alias: "The Dragon's Fang",
    armas: [classArma[12], classArma[13], classArma[14]],
    esHeroe: false,
    imagen: "../images/villain2.png",
    avatar: '../images/villain2-avatar.png',
    colorNombre: '#e2462c'
  },
  {
    nombre: "Spectre Moreau",
    nacionalidad: "France",
    edad: 43,
    alias: "The Ghost Prophet",
    armas: [classArma[15], classArma[16], classArma[17]],
    esHeroe: false,
    imagen: "../images/villain3.png",
    avatar: '../images/villain3-avatar.png',
    colorNombre: '#e2462c'
  },
];

const classLuchador = plantelLuchadores.map(({ nombre, nacionalidad, edad, alias, armas, esHeroe, imagen, avatar, colorNombre }) => {
    return new Luchador(nombre, nacionalidad, edad, alias, armas, esHeroe, imagen, avatar, colorNombre)
  }
);

class Batalla {
  constructor(luchadoresSeleccionados) {
    this.luchadoresSeleccionados = luchadoresSeleccionados;
  }

  armaRandom() {
    return this.luchadoresSeleccionados.map((luchador) => {
      const random = Math.floor(Math.random() * luchador.armas.length);
      return {
        luchador: luchador,
        arma: luchador.armas[random],
      };
    });
  }

  mostrarGanador(nombre, img, color){
    Swal.fire({
      imageUrl: img,
      imageHeight: 300,
      imageAlt: "Ganador imagen",
      text: `Ganador ${nombre}`,
      confirmButtonText: "¿Jugar de nuevo?",
      color: color,
    }).then((jugarDeNuevo) => {
      if (jugarDeNuevo.isConfirmed) {
        this.resetearVidas()
        window.dispatchEvent(new CustomEvent("reiniciarJuego"));
      }
    })
  }

  mostrarProgreso(mensaje, bando, energyBar) {
  mensaje.textContent = bando.luchador.vida <= 0 ? '0' : bando.luchador.vida
  energyBar.style.width =  `${bando.luchador.vida}px` 
  if (bando.luchador.vida < 100) energyBar.style.background = '#ffff4d'
  if (bando.luchador.vida <= 0) {
    energyBar.style.width = '500px'
    energyBar.style.background = 'red'
  }
}

  batallar(mensaje, vidaHeroe, vidaVillain, heroeBar, villainBar) {
    let turno = true;

    const intervalo = setInterval(() => {
      const jugadoresArmados = this.armaRandom();
      const heroe = jugadoresArmados[0]
      const villain = jugadoresArmados[1]
      if (heroe.luchador.vida > 0 && villain.luchador.vida > 0) {
        if (turno) {
          mensaje.innerHTML = heroe.luchador.atacar(villain.luchador, heroe.arma)
          this.mostrarProgreso(vidaVillain, villain, villainBar)
        } else {
          mensaje.innerHTML = villain.luchador.atacar(heroe.luchador, villain.arma)
            this.mostrarProgreso(vidaHeroe, heroe, heroeBar)
        } 
      } 
      
      if (heroe.luchador.vida <= 0 || villain.luchador.vida <= 0) {
        clearInterval(intervalo);
        setTimeout(() => {
          const ganador = heroe.luchador.vida > 0 ? heroe : villain
          this.mostrarGanador(ganador.luchador.nombre, ganador.luchador.avatar, ganador.luchador.colorNombre)
        }, 2000);
        
      }
      turno = !turno;  
    }, 3000);
  }

  resetearVidas(){
    console.log('jugando de nuevo...')
    this.luchadoresSeleccionados.forEach((luchador) => {
      luchador.recargarVida()
    })
  }
}

class Juego {
  constructor(luchadores) {
    this.luchadores = luchadores;
  }

  seleccionarLuchador(bando) {
    const filtroLuchadores = this.luchadores.filter((personaje) => bando === "heroe" ? personaje.esHeroe : !personaje.esHeroe);
    const personajeRandom = Math.floor(Math.random() * filtroLuchadores.length);
    const personajeFinal = filtroLuchadores[personajeRandom];
    return personajeFinal;
  }

  renderizarJugadores(heroe, villano) {
    const contenedor = document.getElementById("contenedor");
    contenedor.innerHTML = `
    <div style="display:flex; flex-direction: column">
      <div style="display:flex">
        <div class='card-container'>
          <p style='color: #fff'>${heroe.nombre} <span id='vida-heroe'>${heroe.vida}</span></p>
          <div class='energy-bar'>
            <div class='heroe-bar'></div>
          </div>
          <img src='${heroe.imagen}' />
        </div>
        <div class='card-container'>
          <p style='color: #fff'>${villano.nombre} <span id='vida-villain'>${villano.vida}</span></p>
          <div class='energy-bar'>
            <div class='villain-bar'></div>
          </div>
          <img src='${villano.imagen}' />
        </div>
      </div>
      <button class='custom-button' id='batallar'>Iniciar batalla</button>
      <p id='mensaje' style='display: none'>Iniciando batalla...</p>
    </div>  
    `;
  }

  iniciarBatalla() {
    const heroe = this.seleccionarLuchador("heroe");
    const villano = this.seleccionarLuchador("villano");
    this.renderizarJugadores(heroe, villano);
    const btnIniciar = document.getElementById('batallar')
    const mensaje = document.getElementById('mensaje')
    const vidaHeroe = document.getElementById('vida-heroe')
    const vidaVillain = document.getElementById('vida-villain')
    const heroeBar = document.querySelector('.heroe-bar')
    const villainBar = document.querySelector('.villain-bar')
    const batalla = new Batalla([heroe, villano]);
    btnIniciar.addEventListener('click', () => {
      batalla.batallar(mensaje, vidaHeroe, vidaVillain, heroeBar, villainBar)
      mensaje.classList.add('mensaje')
      mensaje.style.display = 'block'
      btnIniciar.style.display = 'none'
    })
  }

  mostrarPantallaInicial(){
    const contenedor = document.getElementById('contenedor')
    contenedor.innerHTML = `
      <div id="main" class="main">
        <h1>Battle Game</h1>
        <button class="custom-button">Seleccionar luchadores</button>
        <p>2025 - @battle game</p>
      </div>
    `
    const boton = document.querySelector("button");
    boton.addEventListener("click", () => {
      this.iniciarBatalla();
    });
  }
}

const juego = new Juego(classLuchador);
juego.mostrarPantallaInicial()
window.addEventListener("reiniciarJuego", () => {
  juego.mostrarPantallaInicial();
});
