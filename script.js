let img = document.getElementById('img')
let nome = document.getElementById('nome_num')
let div = document.getElementById('divAmarela')

img.style.width = '200px'
nome.style.fontSize = '30px'
nome.style.lineHeight = '0px'
nome.style.fontWeight = 'lighter'

let nome_num = document.getElementById('input_nome_num')

function send () {
    div.style.height = '55vh'
    url = `https://pokeapi.co/api/v2/pokemon/` + nome_num.value
    fetch(url)
    .then(res => res.json())
    .then(data => {
        console.log(data);
        nome.innerText = data.name + " #" + data.id
        img.src = data.sprites.front_default
    })
    .catch(erro => {
        console.log('erro', erro)
    })
}