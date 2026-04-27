const accordionContainer = document.querySelector('.accordion');
const accordionItemList = document.querySelectorAll('.accordion-item');

accordionContainer.addEventListener('click', (e) => {
  const header = e.target.closest('.accordion-header');
  if(!header) return;

  const accordionItem = header.parentElement;
  const isActive = accordionItem.classList.contains('active');

  accordionItemList.forEach((item) => item.classList.remove('active'));

  if(!isActive) {
    accordionItem.classList.add('active');
  }

  console.log(accordionItem);
})