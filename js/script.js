//Pegar o elemento pelo ID    
    const bars = document.getElementById("bars");
    const nav = document.getElementById("nav");
//Selecionando todos os itens de navegação
    const navItems = document.querySelectorAll("a");
 
//Função para alternar a classe "active" no menu de navegação
    function toggleMenu() {
      nav.classList.toggle("active");
    }

//Ficando o evento de clique no ícone de menu
    bars.addEventListener("click", toggleMenu);

//Adicionar evento de clique a cada item de navegação
    navItems.forEach((item) => {
      item.addEventListener("click", toggleMenu);
      });




//Cards
//Pegae o elemento pelo ID
 const card = document.getElementById("card");
 const srollLeft = document.getElementById("left");
 const scrollRight = document.getElementById("right");


srollLeft.addEventListener("click", () => {
    card.scrollBy({
        left: -200,
        behavior: 'smooth',
    })
    console.log("scrollLeft");
});

scrollRight.addEventListener("click", () => {
    card.scrollBy({
        left: 200,
        behavior: 'smooth',
    })
    console.log("scrollRight");
});