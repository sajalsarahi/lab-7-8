
const pageTitle = document.querySelector("#pageTitle");
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");
const themeBtn = document.querySelector("#themeBtn");
const html = document.documentElement;
const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const count = document.querySelector("#count");

pageTitle.textContent = "Campus Bites";


noteBtn.addEventListener("click", function () {
  const isHidden = note.classList.toggle("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!isHidden));
});


themeBtn.addEventListener("click", function () {
  const isDark = html.getAttribute("data-bs-theme") === "dark";
  const newTheme = isDark ? "light" : "dark";
  html.setAttribute("data-bs-theme", newTheme);
  themeBtn.textContent = newTheme === "dark" ? "Light mode" : "Dark mode";
  themeBtn.setAttribute("aria-pressed", String(newTheme === "dark"));
});


function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return "$" + price;
  }
}


function cardHTML(item) {
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <article class="card h-100">
        <div class="card-body d-flex flex-column">
          <h2 class="h5 mb-0" id="item-title-${item.id}">${item.title}</h2>
          <p class="place mb-1">${item.place}</p>
          <p class="mb-1"><span class="category-pill">${item.category}</span></p>
          <p class="price">${priceLabel(item.price)}</p>
          <button type="button" class="btn-solid theme-primary save-btn mt-auto"
            data-id="${item.id}" aria-pressed="false"
            aria-describedby="item-title-${item.id}">Save</button>
        </div>
      </article>
    </div>`;
}


function renderCards() {
  tourList.innerHTML = items.map(cardHTML).join("");
  count.textContent = `${items.length} items on the menu`;
}

function updateSavedCount() {
  const saved = tourList.querySelectorAll('.save-btn[aria-pressed="true"]').length;
  savedCount.textContent = saved;
}

tourList.addEventListener("click", function (event) {
  const button = event.target.closest(".save-btn");
  if (!button) return;

  const card = button.closest(".card");
  const isSaved = card.classList.toggle("is-saved");
  button.textContent = isSaved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", String(isSaved));
  updateSavedCount();
});

renderCards();
updateSavedCount();