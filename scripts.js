/* Lógica de Programação 
    [x] Saber quando o usuário clicou no botão
    [x] Mudar o posicionamento do modal
    [x] Fazer a máscara ficar visível
    [x] Quando clicar na máscara, fechar o modal
*/
const modal = document.querySelector(".modal");
const mascara = document.querySelector(".mascara-modal");
const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");

// Funções do Modal de Endereço
function mostrarModal(event) {
    if (event) event.preventDefault();
    modal.classList.add("ativo");
    mascara.classList.add("ativo");
    fecharMenu();
}

function esconderModal() {
    modal.classList.remove("ativo");
    mascara.classList.remove("ativo");
}

// Menu Hambúrguer
function alternarMenu() {
    menuBtn.classList.toggle("ativo");
    navMenu.classList.toggle("ativo");
}

function fecharMenu() {
    menuBtn.classList.remove("ativo");
    navMenu.classList.remove("ativo");
}

if (menuBtn) {
    menuBtn.addEventListener("click", alternarMenu);
}

// Fecha o menu automaticamente ao clicar em qualquer link
document.querySelectorAll(".nav-menu a").forEach(link => {
    link.addEventListener("click", fecharMenu);
});
