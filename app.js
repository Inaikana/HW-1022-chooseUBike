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
      da.filter((eki) => {
        const michi = sagasu.value.trim();
        return eki.ar.includes(michi);
      }).forEach((eranda) => {
        console.log(eranda.ar);
      });
    });
});
