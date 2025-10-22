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

      da.filter((eki) => {
        const michi = sagasu.value.trim();
        return eki.ar.includes(michi);
      }).forEach((eranda) => {
        const hoshisa = `<li class="list-group-item fs-5">
          <i class="fas fa-bicycle"></i>
          ${eranda.sna.replace("YouBike2.0_", "")} (20)<br />
          <small class="text-muted">建國北路一段17巷/八德路二段137巷口</small>
          </li>`;

        henko.insertAdjacentHTML("beforeend", hoshisa);
      });
    });
});
