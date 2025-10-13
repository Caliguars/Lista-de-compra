let frutas = ["Maçã", "Uva", "Banana"];
const lista = document.getElementById("lista");

function addItem(fruta){
    let item = document.createElement("li");
    item.classList.add("list-group-item");
    item.classList.add("mb-3");
    item.classList.add("elementos");
    item.textContent = fruta;
    console.log(item);
    lista.appendChild(item);
}

function atualizarLista() {
    console.log(frutas);
    lista.innerHTML = "";
    frutas.forEach(addItem);
}
function btnAdicionar(){
   let fruta = document.getElementById("entrada").value;
   frutas.push(fruta);
    atualizarLista();
}
function btnRemover(){
    frutas.pop();
    atualizarLista();
}
atualizarLista();
function procurar(){
    let pesquisa = document.getElementById("barraPesquisa").value;
    console.log(pesquisa);
    pesquisa = pesquisa.toLowerCase();
    let elements = document.getElementsByClassName("elementos");
    for(i = 0; i < elements.length; i++){
        if(!elements[i].textContent.toLowerCase().includes(pesquisa)){
            elements[i].style.display = "none";
        } else {
            elements[i].style.display = "flex";
        }
    }

}