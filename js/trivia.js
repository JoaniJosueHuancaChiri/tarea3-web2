function verResultados() {
    let correctas = 0;
            
    let respuestas = {
        q1: "Irlanda",
        q2: "Calabaza",
        q3: "Dulce o travesura"
    };
         
    for (let clave in respuestas) {
        let seleccionada = document.querySelector(`input[name="${clave}"]:checked`);
        if (seleccionada && seleccionada.value === respuestas[clave]) {
            correctas++;
        }
    }
      
	let total = Object.keys(respuestas).length;
	let mensaje = `Obtuviste ${correctas} de ${total} respuestas correctas. `;
	document.getElementById("resultado").innerText = mensaje;
	document.getElementById("resultado").style.display = "block";
}