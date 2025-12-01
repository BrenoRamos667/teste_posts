// gerando 30 posts ficticios
const posts = Array.from({length:30}, (_, i, g)=>({
    id: i+1,
    titulo: `Post ${i+1}`,
    conteudo: `Este é o conteudo do post numero ${i+1} kksksksks teste GG4`,
}));
const container = document.getElementById("posts-container");
const btnAnterior = document.getElementById("anterior");
const btnProximo = document.getElementById("proximo");
const paginaInfo = document.getElementById ("pagina-info");
let paginaAtual = 1;
const postsPorPagina = 6
function renderizarPosts(){
    container.innerHTML ="";
    const inicio = (paginaAtual - 1) * postsPorPagina;
    const fim = inicio + postsPorPagina;
    const paginaPosts = posts.slice(inicio, fim);
    paginaPosts.forEach(post =>{
        const div = document.createElement("div");
    div.classList.add("post");
    div.innerHTML=`
    <h3>${post.titulo}</h3>
    <p>${post.conteudo}</p>
    `;
    container.appendChild(div);
    });
    atualizarControles();
}
function atualizarControles(){
paginaInfo.textContent = `Página ${paginaAtual} de ${Math.ceil(posts.length /postsPorPagina )}`;
btnAnterior.disabled = paginaAtual  === 1;
btnProximo.disabled = paginaAtual === Math.ceil (posts.length / postsPorPagina);
}
btnProximo.addEventListener("click",()=>{
    if (paginaAtual < Math.ceil(posts.length / postsPorPagina)){
        paginaAtual++;
        renderizarPosts();
    }
})
btnAnterior.addEventListener("click",() =>{
    if (paginaAtual> 1) {
        paginaAtual--;
        renderizarPosts();
    }
})
renderizarPosts();
