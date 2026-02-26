let lista = [

]

const containerchecklist = document.querySelector(".js-input")

function render(){
    containerchecklist.innerHTML = ""

    // for(const item of lista)
    // {
    //     containerchecklist.innerHTML = containerchecklist.innerHTML + 
    //      `
    //           <div class="flex letratamanho">
    //               <input onclick="alterar('${item.titulo}', ${item.marcado})" type="checkbox" id="3" name="3" ${item.marcado == true?"checked":""}/>
    //               <label for="3">${item.titulo}</label>
    //          </div>
    //       `
    // }
    function forlista(item, index){
        // console.log(item, index)
        containerchecklist.innerHTML = containerchecklist.innerHTML + 
          `
               <div class="flex letratamanho">
                   <input onclick="alterar(${index})" type="checkbox" id="3" name="3" ${item.marcado == true?"checked":""}/>
                   <label for="3">${item.titulo}</label>
                   <button onclick="delet(${index})">Delete</button>
              </div>
          `
    }
    lista.forEach(forlista)

}
