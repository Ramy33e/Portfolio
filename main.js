

////////////////////// navbar///////////////////////////////////////
let mune = document.querySelector("#mune-icon")
let navlinkes = document.querySelector("#navlinkes")

mune.addEventListener("click" , ()=>{
mune.classList.toggle("fa-bars")
mune.classList.toggle("fa-xmark")
navlinkes.classList.toggle("active")

})


//text-Anmation
var textanmation = document.querySelector(".sec-text");
function changeText(text) {
textanmation.classList.remove("run-animation");
textanmation.textContent = text;
void textanmation.offsetWidth; 
textanmation.classList.add("run-animation");
}
function textLoad() {
setTimeout(() => { changeText("Front-End Developer"); }, 0);
setTimeout(() => { changeText("Building modern websites"); }, 3000);
setTimeout(() => { changeText("with HTML, CSS & JS"); }, 6000);
}
textLoad();
setInterval(textLoad, 9000);


//dowenload-CV
var downloadBtn = document.querySelector("#downloadBtn").addEventListener("click" , ()=>{
var x=new XMLHttpRequest();
x.open( "GET", "./CV/Ramy_Ahmed_FlowCV_Resume_2026-03-13 (1).pdf" , true);
x.responseType="blob";
x.onload= function(e){download(e.target.response, "Ramy-CV.pdf", "application/pdf");};
x.send();
})




//aboutSection
const aboutSection = document.querySelector('.about-section');
const observer1 = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if(entry.isIntersecting){
entry.target.classList.add('show'); 

}
});
}, { threshold: 0.3 }); 
observer1.observe(aboutSection);


//skillssection
const skillssection = document.querySelector('.skills-section');
const observer2 = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if(entry.isIntersecting){
entry.target.classList.add('show'); 
}
});
}, { threshold: 0.3 });

observer2.observe(skillssection);

//containerprojects
const containerprojects = document.querySelector('.container-projects');
const observer3 = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if(entry.isIntersecting){
entry.target.classList.add('show');
observer3.unobserve(entry.target);
}
});
}, { 
threshold: 0.3 
});
if (containerprojects) {
observer3.observe(containerprojects);
}




//containerprojects
const FAQ = document.querySelector('#FAQ');
const observer4 = new IntersectionObserver((entries) => {
entries.forEach(entry => {
if(entry.isIntersecting){
entry.target.classList.add('show'); 
}
});
}, { threshold: 0.3 });

observer4.observe(FAQ);



//testimonials
const testimonials_section =document.querySelector(".testimonials-section")
const observer5 = new IntersectionObserver((entries)=>{
entries.forEach( entry =>{
if(entry.isIntersecting){
entry.target.classList.add('show'); 
}
});
} ,{ threshold: 0.3 })
observer5.observe(testimonials_section);


//contact-section
const contact_section =document.querySelector(".contact-section")
const observer6 = new IntersectionObserver((entries)=>{
entries.forEach( entry =>{
if(entry.isIntersecting){
entry.target.classList.add('show'); 
}
});
} ,{ threshold: 0.3 })
observer6.observe(contact_section);





//contact-section
const certificates_section =document.querySelector(".certificates-section")
const observer7 = new IntersectionObserver((entries)=>{
entries.forEach( entry =>{
if(entry.isIntersecting){
entry.target.classList.add('show'); 
}
});
} ,{ threshold: 0.3 })
observer7.observe(certificates_section);





