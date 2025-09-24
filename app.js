const moodBtn = document.getElementById("mood-btn");
const moodImg = document.getElementById("mood-img");
const header = document.querySelector("header");
const cards = document.querySelectorAll(".card");
const filtersBtns = document.querySelectorAll(".filters-btn");
const removeBtns = document.querySelectorAll(".remove-btn");
const allExtensions = document.getElementById("all-btn");
const activeExtensions = document.getElementById("active-btn");
const inactiveExtensions = document.getElementById("inactive-btn");
const slideBtns = document.querySelectorAll('.slide-button');

slideBtns.forEach(btn => {
  const updateBackgroundColor = () => {
    const value = parseInt(btn.value);
    if (value===0){
      btn.style.background= 'hsl(226, 11%, 37%)';
    } else {
      btn.style.background= 'rgb(192, 11, 11)';
    }
  };
  console.log('Slider value:', btn.value);
  btn.addEventListener("input", updateBackgroundColor);
  updateBackgroundColor();
});


function filterCards(filterType) {
  cards.forEach(card => {
    const slideBtn = card.querySelector(".slide-button");
    const slideBtnValue = parseInt(slideBtn.value);

    if (filterType === 'all') {
      card.style.display = "flex"; 
    } else if (filterType === 'active') {
      card.style.display = slideBtnValue === 1 ? "flex" : "none";
    } else if (filterType === 'inactive') {
      card.style.display = slideBtnValue === 0 ? "flex" : "none";
    }
  });
}

allExtensions.addEventListener("click", () => filterCards('all'));
activeExtensions.addEventListener("click", () => filterCards('active'));
inactiveExtensions.addEventListener("click", () => filterCards('inactive'));


let darkMode = false;
let darkModeStyles = null;

moodBtn.addEventListener('click', () => {
  darkMode = !darkMode;

  if (darkMode) {
    document.body.style.background = 'linear-gradient(180deg, #040918 0%, #091540 100%)';
    document.body.style.color = 'white';

    header.style.backgroundColor = 'hsl(226, 25%, 17%)';
    header.style.color = 'white';
    moodBtn.style.backgroundColor= 'hsl(225, 23%, 24%)';

    cards.forEach(card => {
      card.style.backgroundColor = 'hsl(226, 25%, 17%)';
      card.style.color = 'white';
    });

    filtersBtns.forEach(btn => {
      btn.style.backgroundColor = 'hsl(226, 25%, 17%)';
      btn.style.color = 'white';
    });

    removeBtns.forEach(btn => {
        btn.style.backgroundColor= 'hsl(226, 25%, 17%)';
        btn.style.color = 'white';
    });

    darkModeStyles = document.createElement('style');
    darkModeStyles.textContent = `
.filters-btn:hover{
    background-color: rgb(192, 11, 11) !important; 
    color: white !important;
    border: 0 !important; 
}
.filters-btn:focus{
    background-color: hsl(226, 11%, 37%) !important;
    border: 1px solid rgb(192, 11, 11) !important;
    color: white !important;
}
    .remove-btn:hover{
    background-color: rgb(192, 11, 11) !important; 
    }
    .remove-btn:focus{
    background-color: hsl(226, 11%, 37%) !important;
    border: 1px solid rgb(192, 11, 11) !important;
    color: white !important;
    }
    `;
     document.head.appendChild(darkModeStyles);

    moodImg.src = 'images/icon-sun.svg';
  } else {
    // Remove inline styles so CSS :hover/:focus still work
    document.body.style.background = '';
    document.body.style.color = '';

    header.style.backgroundColor = '';
    header.style.color = '';
    moodBtn.style.backgroundColor= '';


    cards.forEach(card => {
      card.style.backgroundColor = '';
      card.style.color = '';
    });

    filtersBtns.forEach(btn => {
      btn.style.backgroundColor = '';
      btn.style.color = '';
    });
    removeBtns.forEach(btn => {
        btn.style.backgroundColor='';
        btn.style.color= '';
    })
    if (darkModeStyles) {
      darkModeStyles.remove();
      darkModeStyles = null;
    }
    moodImg.src = 'images/icon-moon.svg';
  }
});
