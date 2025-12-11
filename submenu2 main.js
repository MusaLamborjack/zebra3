let burgerMenu = document.querySelector(".burgermenu");
let submenu = document.querySelector(".submenu");


let showMenu = false;

burgerMenu.addEventListener("click", () => {
  if (showMenu) {
    submenu.style.display = "none";
    showMenu = false;
  } else {
    submenu.style.display = "block";
    showMenu = true;
  }
  
  
});     


// window.addEventListener('resize', () => {
//   if (window.innerWidth > 825) {
//     console.log("resize")
//         submenu.style.display = "inline-block";
//       }

//     if (window.innerWidth < 824) {
//       submenu.style.display = "none"
//     }
// });