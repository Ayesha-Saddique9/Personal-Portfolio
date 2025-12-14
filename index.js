const navList = document.querySelectorAll('.link');
const menuIcon = document.getElementById('menu');
const navLinksContainer = document.querySelector('.nav-list');
const getData = document.querySelectorAll('.msg')
const contactForm = document.getElementById('form');
const showMsg = document.getElementById('result');

navList.forEach(link =>{
    link.addEventListener('click',()=>{
     navList.forEach(nav =>{
       nav.classList.remove('active');

           link.classList.add('active');

     })
    })
})


menuIcon.addEventListener('click', () => {
  navLinksContainer.classList.toggle('active');
});


contactForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    showMsg.textContent = '✅Message Sent Successfully';
    showMsg.style.color = 'aqua';

contactForm.reset();

     setTimeout(() => {
    showMsg.textContent = '';
  }, 3000);
})

