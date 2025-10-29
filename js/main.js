
const cloud = document.querySelectorAll('.cloud');
const boat = document.querySelector('.boat');
const fantasy = document.querySelector('.fantasy');
const h1 = document.querySelector('h1');


let txt = h1.innerHTML;
h1.innerHTML = ''

function str(i = 0) {
    h1.innerHTML += txt[i]
    i++
    
    if(i < txt.length) {
        setTimeout(() => {
            str(i)
        },200);
    }
}
str()



window.addEventListener('scroll', function () {

    const windowY = window.scrollY
    
    cloud.forEach(clouds => {

    const speed = clouds.getAttribute('data-speed');

    clouds.style.transform = `translate(${windowY * speed}px)`
    })


    const boatSpeed = boat.getAttribute('data-speed')
    boat.style.transform = `translate(${windowY * boatSpeed}px)`
    fantasy.style.objectPosition = `0 ${windowY / 10}%`
})

