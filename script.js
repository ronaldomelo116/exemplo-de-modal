const abrirModal = document.querySelector('#abrir-modal');
const modalAberto = document.querySelector('#modal-aberto');
const fecharModal = document.querySelector ('#fechar-modal');

  abrirModal.addEventListener('click',()=> {
    modalAberto.showModal();
  })

  fecharModal.addEventListener('click',()=> {
    modalAberto.close();
  })

  modalAberto.addEventListener('click', (e)=> {
    const dimensoes = modalAberto.getBoundingClientRect();

    if (e.target === modalAberto) {
    modalAberto.close();
  }
});
