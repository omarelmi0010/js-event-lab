const hoverBtn = document.getElementById("hoverBtn");
const hoverMessage = document.getElementById("hoverMessage");

hoverBtn.addEventListener("mouseover", function() {
    hoverMessage.textContent = "Mouse is over the button";
});

hoverBtn.addEventListener("mouseout", function() {
    hoverMessage.textContent = "Mouse left the button";
});