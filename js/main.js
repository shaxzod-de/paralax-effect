let clouds = document.querySelectorAll('.cloud');
let boat = document.querySelector('.boat');
let h1 = document.querySelector('h1');
// let headerTitle = document.querySelector('.header__title');

let txt=h1.textContent;
h1.textContent = '';

function str(i=0){
    h1.textContent += txt[i];
    i++;
    if(i < txt.length){
        setTimeout(() => str(i), 100);
    }
}
str();

window.addEventListener('scroll', function() {
    let windowY = window.scrollY;
    clouds.forEach(cloud => {
        let dataSpeed = cloud.getAttribute('data-speed');
        cloud.style.transform = `translate(${windowY * dataSpeed}px)`;
    });
    let boatSpeed = boat.getAttribute('data-speed');
    boat.style.transform = `translate(${windowY * boatSpeed}px)`;




});