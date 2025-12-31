
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    item.querySelector('.faq-question').addEventListener('click', () => {

        faqItems.forEach(i => {
            if (i !== item) i.classList.remove('active');
        });

        item.classList.toggle('active');
    });
});

document.addEventListener("DOMContentLoaded", function () {

    const calendarBtn = document.getElementById("calendar-btn");
    const calendarPopup = document.getElementById("calendarPopup");

    if (!calendarBtn || !calendarPopup) {
        console.error("Calendar elements not found");
        return;
    }

    calendarBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        calendarPopup.classList.toggle("show");
    });

    document.addEventListener("click", function () {
        calendarPopup.classList.remove("show");
    });

});
const bell = document.getElementById("bellIcon");
const popup = document.getElementById("bellPopup");
const closeBtn = document.getElementById("popupClose");

bell.addEventListener("click", () => {
  popup.style.display = "block";
  popup.classList.add("popup-blink"); // content blink
});

closeBtn.addEventListener("click", () => {
  popup.style.display = "none";
  popup.classList.remove("popup-blink");
});


/* REGISTER POPUP */
function openPopup(){
  document.getElementById("overlay").style.display = "flex";
}

function closePopup(){
  document.getElementById("overlay").style.display = "none";
}

/* LOGIN SUCCESS */
function loginSuccess(){
  // close register popup
  document.getElementById("overlay").style.display = "none";

  // open success popup
  document.getElementById("successPopup").style.display = "flex";

  // redirect after 3 seconds
  setTimeout(() => {
    window.location.href = "home.html";
  }, 3000);
}

function closeSuccess(){
  document.getElementById("successPopup").style.display = "none";
}

/* CALENDAR */
document.addEventListener("DOMContentLoaded", function () {
  const calendarBtn = document.getElementById("calendar-btn");
  const calendarPopup = document.getElementById("calendarPopup");

  if (calendarBtn && calendarPopup) {
    calendarBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      calendarPopup.classList.toggle("show");
    });

    document.addEventListener("click", function () {
      calendarPopup.classList.remove("show");
    });
  }
});

 // Toggle dropdown on profile pic click
    profilePic.addEventListener("click", (e) => {
      e.stopPropagation(); // prevent event bubbling
      dropdownMenu.classList.toggle("active");
    });

    // Close dropdown when clicking anywhere else
    document.addEventListener("click", (e) => {
      if (!dropdownMenu.contains(e.target) && e.target !== profilePic) {
        dropdownMenu.classList.remove("active");
      }
    });

    function logoutUser() {
  // optional: clear login data
  // localStorage.clear();
  // sessionStorage.clear();

  window.location.href = "logout.html"; // or login.html
}
