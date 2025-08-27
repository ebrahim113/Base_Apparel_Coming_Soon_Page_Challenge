const emailInput = document.querySelector(".email input");

const submitBtn = document.querySelector(".arrow");

const errorImg = document.querySelector(".email img");

const errorP = document.querySelector(".email p");

submitBtn.addEventListener("click", (_) => {
  if (!/\w+@\w+\.\w+/.test(emailInput.value)) {
    errorImg.style.display = "block";
    errorP.style.display = "block";
    emailInput.className = "error";
  } else {
    errorImg.style.display = "none";
    errorP.style.display = "none";
    emailInput.classList.remove("error");
  }
});

const mobileChanges = (_) => {
  if (screen.width < 768) {
    document.querySelector(".image img").src = "images/hero-mobile.jpg";
    document.querySelector(".image").style.marginTop = "97px";
    document.querySelector(".logo").classList.add("mobile");
  }
};

onresize = mobileChanges;
