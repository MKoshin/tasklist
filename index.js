// const storage = localStorage.getItem("nomeMarco")
// const final = document.querySelector(".js-input")
// final.innerHTML = storage
const func = localStorage.getItem("listinha")
const convert = JSON.parse(func)
lista = convert == undefined?[]:convert

const adicionar = document.querySelector(".add")

function botaoAdd(){
    // console.log("Oi")
    const texto = document.querySelector(".input-texto")
    // console.log(texto.value)
    const adquired  = texto.value
    
    if(adquired == ""){
        return
    }
    lista.push({
        titulo: adquired,
        marcado: false
    })
    render()
    // localStorage.setItem("nomeMarco", final.innerHTML)
    localStorage.setItem("listinha", JSON.stringify(lista))
    texto.value = ""

}

adicionar.addEventListener("click", botaoAdd)

render()

function alterar(posição){

    function dobrar(item, index){
        if(posição == index){
           return true
        }else{
            return false
        }
    }

    const procurar = lista.find(dobrar)
    procurar.marcado = !procurar.marcado
    console.log(lista)
    localStorage.setItem("listinha", JSON.stringify(lista))
}

function delet(posiçao){
    function filterlista(item, index){
        if(posiçao == index){
            return false
        }else{
            return true
        }
    }
    const procurar = lista.filter(filterlista)
    lista = procurar
    localStorage.setItem("listinha", JSON.stringify(lista))
    render()
}
