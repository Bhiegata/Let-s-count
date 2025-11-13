function contar(){
    let inicio = Number(document.getElementById('inicio').value);
    let fim = Number(document.getElementById('fim').value);
    let passo = Number(document.getElementById('passo').value);
    let resultado = document.getElementById('resultado')
    let loading = document.getElementById('loading')
    
    resultado.innerHTML = 'Counting....<br>'

    if(passo.length === 0 || passo.length == 0 || inicio.length == 0 || fim.length == 0 || passo == 0){
        resultado.innerHTML = `<p style="color: red">Enter valid numbers.</p>`
    
    } else if (inicio > fim){
        for (let contador = inicio; contador >= fim; contador -= passo){
            resultado.innerHTML += ` ${contador} 👉`
        }
    } else if (inicio == fim) {
        resultado.innerHTML = `${inicio}`
    
    } else {
        for(let contador = inicio; contador <= fim; contador += passo){
        
        resultado.innerHTML += ` ${contador} 👉`

        }
    }   
       resultado.innerHTML += `    \u{1F3C1}`
}
document.getElementById('submit').addEventListener('click', contar);