const selectAllId = document.getElementById("selectAllId");
const vegetableId = document.getElementById("vegetableId");
const fruitsId = document.getElementById("fruitsId");
const veg1 = document.getElementById("veg1");
const veg2 = document.getElementById("veg2");
const veg3 = document.getElementById("veg3");
const fruit1 = document.getElementById("fruit1");
const fruit2 = document.getElementById("fruit2");
const fruit3 = document.getElementById("fruit3");

selectAllId.onclick = function() {
    vegetableId.checked = !vegetableId.checked;
    fruitsId.checked = !fruitsId.checked;
    veg1.checked = !veg1.checked;
    veg2.checked = !veg2.checked;
    veg3.checked = !veg3.checked;
    fruit1.checked = !fruit1.checked;
    fruit2.checked = !fruit2.checked;
    fruit3.checked = !fruit3.checked;
}
vegetableId.onclick = function() {
    veg1.checked = !veg1.checked;
    veg2.checked = !veg2.checked;
    veg3.checked = !veg3.checked;
}
fruitsId.onclick = function() {
    fruit1.checked = !fruit1.checked;
    fruit2.checked = !fruit2.checked;
    fruit3.checked = !fruit3.checked;
}
document.addEventListener("change", function() {
    if (veg1.checked && veg2.checked && veg3.checked) {
        vegetableId.checked = true;
    } else {
        vegetableId.checked = false;
    }
    if (fruit1.checked && fruit2.checked && fruit3.checked) {
        fruitsId.checked = true;
    } else {
        fruitsId.checked = false;
    }
    if (vegetableId.checked && fruitsId.checked) {
        selectAllId.checked = true;
    } else {
        selectAllId.checked = false;
    }
    event.preventDefault();
})