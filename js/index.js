// ^ Write your JavaScript code here


var html=document.querySelector("html");
var ele= document.querySelector("#theme-toggle-button");
var scrolltToTop=document.querySelector("#scroll-to-top");
var targetElement = document.getElementById("hero-section");
var about =document.querySelector("#about");
var portfolio =document.querySelector("#portfolio");
var experience =document.querySelector("#experience");
var testimonials =document.querySelector("#testimonials");
var contact =document.querySelector("#contact");
var skillsSection =document.querySelector("#skills-section");
var nextTestimonial=document.querySelector("#next-testimonial");
var prevTestimonial=document.querySelector("#prev-testimonial");
var closeSettings=document.querySelector("#close-settings");
var settingsToggle=document.querySelector("#settings-toggle");
var resetSettings=document.querySelector("#reset-settings");
var links=document.querySelectorAll(".nav-links a");
var navItems=document.querySelectorAll(".grid .portfolio-item");
var navBtns=document.querySelectorAll(".portfolio-filter");
var testimonialCard=document.querySelectorAll(".testimonial-card");
var carouselIndicator=document.querySelectorAll(".carousel-indicator");
var fontOption=document.querySelectorAll(".font-option");
console.log();

//......
//nav tab
for(var i=0 ;i<navBtns.length;i++){
  navBtns[i].addEventListener("click",function(e){
        var ele=e.target;
     ele.classList.remove("activebtntap");
    for(var j=0 ;j<navItems.length;j++){
       if(ele.getAttribute("data-filter")==="all"){
         removeactivebtntap();
        for(var f=0;f<=navItems.length;f++){
           navItems[f].style.display="block";
        }
          
      }
       if(ele.getAttribute("data-filter")===navItems[j].getAttribute("data-category")){
         navItems[j].style.display="block";
         navBtns[0].style.backgroundColor ="rgb(69, 85, 108)";
         removeactivebtntap();
        ele.classList.add("activebtntap");
      }
      else{
       navItems[j].style.display="none";
      }
    }
  })
}
function removeactivebtntap(){
  for(var i=0;i<navBtns.length;i++){
   navBtns[i].classList.remove("activebtntap");
  }
}

//..............

//Carousel 
let index = 0;
carouselIndicator[index].style.backgroundColor ="rgb(168, 85, 247)";
carouselIndicator[index].style.transform =`scale(${1.2})`;
function moveCarousel() {
 for(var i=0;i<testimonialCard.length;i++){
   testimonialCard[i].style.transform = `translateX(${index * 100}%)`;  
 }
    carouselIndicator[index].style.backgroundColor ="rgb(168, 85, 247)";
    carouselIndicator[index].style.transform =`scale(${1.2})`;
   
  
}
//next icon
nextTestimonial.addEventListener("click",function () {
  if (index < testimonialCard.length - 3) {
    index++;
  } else {
    index = 0; 
  }
  moveCarousel();
  if(index===0){
      carouselIndicator[3].style.backgroundColor ="rgb(69, 85, 108)";
      carouselIndicator[3].style.transform =`scale(${1})`;
    }
   if(index <4){
      carouselIndicator[index-1].style.backgroundColor ="rgb(69, 85, 108)";
      carouselIndicator[index-1].style.transform =`scale(${1})`;
    }
   
});
//prev icon
prevTestimonial.addEventListener("click",function () {
  if (index > 0) {
    index--;
  } else {
    index = testimonialCard.length - 3; 
  }
  moveCarousel();
  if(index===3){
      carouselIndicator[0].style.backgroundColor ="rgb(69, 85, 108)";
      carouselIndicator[0].style.transform =`scale(${1})`;
    }
  
    if(index>=0&&index<3){
      carouselIndicator[index+1].style.backgroundColor ="rgb(69, 85, 108)";
      carouselIndicator[index+1].style.transform =`scale(${1})`;
    }
});

//carouselIndicator
function bttn(ind){
  for(var j=0;j<testimonialCard.length;j++){
       if(j<carouselIndicator.length){
        var dataIndx=carouselIndicator[ind].getAttribute("data-index");
       }
    testimonialCard[j].style.transform = `translateX(${dataIndx*100}%)`;
 }
  carouselIndicator[ind].style.backgroundColor ="rgb(168, 85, 247)";
    carouselIndicator[ind].style.transform =`scale(${1.2})`;
}
function remactive(indicatorIndex){
   for(var i=0;i<carouselIndicator.length;i++){
    if(i!=indicatorIndex){
      carouselIndicator[i].style.backgroundColor ="rgb(69, 85, 108)";
    carouselIndicator[i].style.transform =`scale(${1})`;
    }
    
   }
}

carouselIndicator[0].addEventListener("click",function(){
remactive(0);
 bttn(0);

})
carouselIndicator[1].addEventListener("click",function(){ 
  remactive(1);
 bttn(1);
})
carouselIndicator[2].addEventListener("click",function(){
  remactive(2);
 bttn(2);
})
carouselIndicator[3].addEventListener("click",function(){
  remactive(3);
  bttn(3);
})


//..............

//page mode
ele.addEventListener("click",function(){
    html.classList.toggle("dark");
})
//.........
//nav bar
links[0].classList.add("active");
window.addEventListener("scroll", function()  {
  var scrollPos = window.scrollY + 100;

  // remove active
  for(var i=0;i<links.length;i++){
    links[i].classList.remove("active");
  }

  // add active
  if (
    scrollPos >= targetElement.offsetTop &&
    scrollPos < about.offsetTop
  ) {
    links[0].classList.add("active");
  } 
  else if (
    scrollPos >= about.offsetTop &&
    scrollPos < skillsSection.offsetTop
  ) {
    links[1].classList.add("active");
  } 
  else if (scrollPos >= portfolio.offsetTop&&
           scrollPos < experience.offsetTop
  ) {
    links[2].classList.add("active");
  }
  else if (scrollPos >=experience.offsetTop&&
           scrollPos < testimonials.offsetTop
  ) {
    links[3].classList.add("active");
  }
  else if (scrollPos >=testimonials.offsetTop&&
           scrollPos < contact.offsetTop
  ) {
    links[4].classList.add("active");
  }
  else if (scrollPos >=contact.offsetTop) {
    links[5].classList.add("active");
  }
});
//.........

// rocket button
scrolltToTop.addEventListener("click", function() {
  if (targetElement) {
    targetElement.scrollIntoView({
      behavior: 'smooth'
    });
    setTimeout(function(){
       scrolltToTop.classList.replace("opacity-1","opacity-0");
       scrolltToTop.classList.replace("visible","invisible");
    },1000);
  }
});
//
// 
window.addEventListener("scroll",function(){
   var scrollPos =window.scrollY ;
  if(scrollPos>=325){
       scrolltToTop.classList.replace("opacity-0","opacity-1");
       scrolltToTop.classList.replace("invisible","visible");
  }
    if(scrollPos < about.offsetTop){
     setTimeout(function(){
       scrolltToTop.classList.replace("opacity-1","opacity-0");
       scrolltToTop.classList.replace("visible","invisible");
    },1000);
  }
   
});
///.....
///model
closeSettings.addEventListener("click",function(){
  document.querySelector("#settings-sidebar").classList.add("translate-x-full");
})
resetSettings.addEventListener("click",function(){
  document.querySelector("#settings-sidebar").classList.add("translate-x-full");
  document.querySelector("body").style.cssText="font-family: Cairo, sans-serif;";
})
settingsToggle.addEventListener("click",function(){
  document.querySelector("#settings-sidebar").classList.remove("translate-x-full");
})

for(var i=0 ;i<fontOption.length;i++){
  fontOption[i].addEventListener("click",function(e){
    if(e.target.getAttribute("data-font")==="alexandria"){
      document.querySelector("body").style.cssText="font-family:Alexandria, sans-serif;";
      document.querySelector(".checkA").classList.replace("opacity-0","opacity-1");
      document.querySelector(".checkC").classList.replace("opacity-1","opacity-0");
      document.querySelector(".checkT").classList.replace("opacity-1","opacity-0");
    }
    if(e.target.getAttribute("data-font")==="cairo"){
      document.querySelector("body").style.cssText="font-family: Cairo, sans-serif;";
      document.querySelector(".checkC").classList.replace("opacity-0","opacity-1");
      document.querySelector(".checkA").classList.replace("opacity-1","opacity-0");
      document.querySelector(".checkT").classList.replace("opacity-1","opacity-0");
    }
    if(e.target.getAttribute("data-font")==="tajawal"){
      document.querySelector("body").style.cssText="font-family: Tajawal, sans-serif;";
      document.querySelector(".checkT").classList.replace("opacity-0","opacity-1");
      document.querySelector(".checkC").classList.replace("opacity-1","opacity-0");
      document.querySelector(".checkA").classList.replace("opacity-1","opacity-0");
    }
  })

}