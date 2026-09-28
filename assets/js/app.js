import { placeData } from "./PlaceData.js";
// Variebale
let mobileMenu = document.getElementById("MobileMenu");
let btnMenu = document.getElementById("btnMenu");
let advancedFilter = document.getElementById("advanceFilter");
let btnFilter = document.getElementById("btnAdvanced");
let containerPlace = document.getElementById("containerPlace");
let searchBox = document.getElementById("searchBox");
let btnSearch = document.getElementById("btnSearch");
let propertiesFilter = document.querySelectorAll("#propertiesFilter button");
let resetBtnFilter = document.getElementById("resetBtnFilter");
let btnsRate = document.querySelectorAll("#rates button");

// MenuMobile
btnMenu.addEventListener("click", () => {
  mobileMenu.classList.toggle("max-[900px]:-top-240");
  mobileMenu.classList.toggle("max-[900px]:top-0");
  document.body.classList.toggle("overflow-y-hidden");
  btnMenu.classList.toggle("ri-menu-line");
  btnMenu.classList.toggle("ri-close-line");
});

// AdvancedFilterShow
btnFilter.addEventListener("click", () => {
  btnFilter.classList.toggle("ri-filter-2-line");
  btnFilter.classList.toggle("ri-filter-2-fill");
  advancedFilter.classList.toggle("right-0");
  advancedFilter.classList.toggle("Advanced-filter");
  advancedFilter.classList.toggle("block");
});
function show(listPlace) {
  containerPlace.innerHTML = listPlace
    .map(
      (item) =>
        `<div
              class="box bg-white text-center rounded-5 lg:w-[29%] max-sm:w-full md:w-[49%] pb-4"
            >
              <img
              loading="lazy"
                class="overflow-hidden rounded-top-5"
                src=${item.imgPlace}
                alt="box-1"
              />
              <h3 class="m-2 text-capitalize">${item.namePlace}</h3>
              <!-- PROPERTIES BOX -->
              <div class="flex gap-5 justify-center items-center p-4">
                <div
                  class="bg-[#afe0ce] rounded-4 p-2 grid place-content-center w-full"
                >
                  <p>
                    <i class="ri-map-pin-line text-xl"></i> Address:
                    <span>${item.addressPlace}</span>
                  </p>
                  <div class="flex gap-2 mt-3">
                    <p
                      class="text-[#0d1321] text-[14px] bg-white px-3 py-0.5 rounded-pill"
                    >
                      ${item.badgeOne}
                    </p>
                  </div>
                </div>
                <div class="space-y-3">
                  <div
                    class="flex bg-[#afe0ce] justify-center items-center min-w-1/4 rounded-pill"
                  >
                    <i class="ri-star-fill text-[#0d1321]"></i>
                    <p class="m-0">${item.ratePlace}</p>
                  </div>
                  <div
                    class="flex bg-[#afe0ce] justify-center px-1.5 py-0.5 min-w-1/4 items-center rounded-pill"
                  >
                    <i class="ri-user-fill text-[#0d1321]"></i>
                    <p class="m-0">${item.peoplePlace}</p>
                  </div>
                </div>
              </div>
              <!-- BUTTON & PRICE -->
              <div class="flex justify-around items-center">
                <div id="parentItem" class="flex items-center gap-2">
                 <i onclick="alert('coming soon')" class="ri-heart-line text-[30px] mt-2 cursor-pointer"></i>
                 <button class="btn-main w-">Book now</button>
                </div>
                <p class="text-xl mt-3">${item.pricePlace}<span>$</span></p>
              </div>
        </div>
        `,
    )
    .join("");
}
show(placeData);
// Search
function clickBtnSearch() {
  let val = searchBox.value.toLowerCase();
  let filterPlace = placeData.filter((item) =>
    item.namePlace.toLowerCase().includes(val),
  );
  show(filterPlace);
}

btnSearch.addEventListener("click", clickBtnSearch);
searchBox.addEventListener("input", clickBtnSearch);
// Filter
// 1st: filter Properties
function filterProperties(e) {
  let filterProperties = placeData.filter((item) => {
    return e.target.textContent == item.badgeOne;
  });
  show(filterProperties);
}
propertiesFilter.forEach((btn, index, btns) => {
  btns[index].addEventListener("click", filterProperties);
  btn.addEventListener("click", () => {
    btn.classList.toggle(`bg-emerald-500!`);
    btn.classList.toggle(`text-white`);
  });
});
resetBtnFilter.addEventListener("click", () => {
  show(placeData);
  propertiesFilter.forEach((btn) => {
    btn.classList.remove(`bg-emerald-500!`);
    btn.classList.remove(`text-white`);
  });
});
// 2nd: Filter Rate
function filterRates(e) {
  let filterRate = placeData.filter((item) => {
    return e.target.textContent == item.ratePlace;
  });
  show(filterRate);
}
btnsRate.forEach((item) => {
  item.addEventListener("click", filterRates);
});
