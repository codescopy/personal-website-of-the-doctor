
//document.body.classList.add("no-scroll");

const allItemsMenu = [document.querySelector('.menu-nahno'), 
    document.querySelector('.menu-khadamat'), document.querySelector('.menu-itasil-bina'),
     document.querySelector('.menu-tawsiyat'), document.querySelector('.close-icon')]

const menuElem = document.querySelector('.menu')


allItemsMenu.forEach((itemMenu) => {
      
     itemMenu.addEventListener('click', () => {
        
             document.querySelector('.menu-items').style.opacity = '0'
             document.querySelector('.menu-items').style.transform = 'translate(100%)';

             document.querySelector('.hide-the-background').style.opacity = '0';
             document.querySelector('.hide-the-background').style.transform = 'translate(100%)';


             document.querySelector('.close-icon').style.opacity = '0'
             document.querySelector('.close-icon').style.transform = 'translate(100%)';

             document.querySelector('.menu').style.zIndex = '99'
             document.body.classList.remove("no-scroll");
        
     })
})

menuElem.addEventListener('click', () => {
            
             document.querySelector('.menu-items').style.opacity = '1';
             document.querySelector('.menu-items').style.transform = 'translate(0)';

             document.querySelector('.hide-the-background').style.opacity = '1';
             document.querySelector('.hide-the-background').style.transform = 'translate(0)';

             document.querySelector('.close-icon').style.opacity = '1';
             document.querySelector('.close-icon').style.transform = 'translate(0)';

             document.querySelector('.menu').style.zIndex = '0'
             document.body.classList.add("no-scroll");
})
           
function handleResize() {
    if (window.innerWidth >= 824) {
        document.querySelector('.menu-items').style.opacity = '0';

        document.querySelector('.close-icon').style.opacity = '0';

        document.body.classList.remove("no-scroll");

    }
     
}

window.addEventListener('resize', handleResize)

handleResize()