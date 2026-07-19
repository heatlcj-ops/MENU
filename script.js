const pages = document.querySelectorAll(".page");

pages.forEach((page,index)=>{
    page.style.zIndex = pages.length-index;
});

let current = 0;

document.getElementById("next").onclick = ()=>{

    if(current < pages.length){

        pages[current].classList.add("flip");

        pages[current].style.zIndex=current;

        current++;
    }

}

document.getElementById("prev").onclick = ()=>{

    if(current>0){

        current--;

        pages[current].classList.remove("flip");

        pages[current].style.zIndex=pages.length-current;

    }

}