const config = {

type: Phaser.AUTO,// es mayusculas 
width: 360,
height: 640,
parent: "juego",
backgroundColor: "#ff88df",
scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
},

scene: {

create: crear

}

};

const game = new Phaser.Game(config);

let boton;
let contador = 0;
let textoContador;
let textoEstado;

let colores = [
    0x0000ff,
    0xff0000,
    0x00ff00,
    0xffff00,
    0xff00ff
]

let indiceColor = 0;
let juegoTerminado = false;

function crear(){

boton = this.add.circle(200, 350, 100, colores[indiceColor]);//no indica los colores que debian de agregarse, cambie de rectangulo a circulo
boton.setInteractive();

this.add.text(150, 140, "Haz clic", {
    fontSize: "20px",
    color: "#ffffff"
});

textoContador = this.add.text(140, 50, "Clics: 0", {
    fontSize: "24px",
    color: "#ffffff"
});

textoEstado = this.add.text(110, 90, "", {
    fontSize: "24px",
    color: "#4c00ff"
});

boton.on("pointerdown", cambiarColor)

}



function cambiarColor(){

if (juegoTerminado === true) return// no tenia los simbolos ===

boton.scene.tweens.add({// no tenia el botno

targets: boton,
scaleX: 1.2,
scaleY: 1.2,
duration: 100,
yoyo: true

});

contador = contador + 1;

textoContador.setText("Clics: " + contador);

indiceColor = indiceColor + 1;

boton.fillColor = colores[indiceColor];//no estaba el indice de colores para llamar 

if (indiceColor >= colores.length - 1) {// no era necesario f

textoEstado.setText("¡Ganaste!");

boton.disableInteractive();

juegoTerminado = true;// habia un signo de mas 

}
return

}





