const botan = document.querySelector("#botan");
const sagasu = document.querySelector("#searchKeyword");

const www =
  "https://tcgbusfs.blob.core.windows.net/dotapp/youbike/v2/youbike_immediate.json";

botan.addEventListener("click", () => {
  fetch(www)
    .then((DA) => {
      return DA.json();
    })
    .then((da) => {
      const henko = document.querySelector(".siteList");
      henko.innerHTML = ""; //每次點擊時 先清空先前產生在這個ul裡的所有li
      da.filter((eki) => {
        const michi = sagasu.value.trim();
        return eki.ar.includes(michi);
      }).forEach((eranda) => {
        const hoshisa = `<li class="list-group-item fs-5">
          <i class="fas fa-bicycle"></i>
          ${eranda.sna.replace("YouBike2.0_", "")} (${
          eranda.available_rent_bikes
        })<br />
          <small class="text-muted">${eranda.ar}</small>
          </li>`;

        henko.insertAdjacentHTML("beforeend", hoshisa);
      });
    });
});
