// Lab 7 &8: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.

// I used ChatGPT for JavaScript examples and explanations to help complete the tasks.




// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
const pageTitle = document.querySelector("#pageTitle");
pageTitle.textContent = "Lucia's Campus Cafe";

const noteBtn = document.querySelector("#noteBtn");
const note = document.querySelector("#note");

// - Hide note button (#noteBtn): toggle the class d-none on #note,
//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
function toggleNote() {
  note.classList.toggle("d-none");

  if (note.classList.contains("d-none")) {
    noteBtn.textContent = "Show note";
    noteBtn.setAttribute("aria-expanded", "false");
  } else {
    noteBtn.textContent = "Hide note";
    noteBtn.setAttribute("aria-expanded", "true");
  }
}

noteBtn.addEventListener("click", toggleNote);

// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.
const themeBtn = document.querySelector("#themeBtn");
const html = document.documentElement;

// Switch between light and dark mode
function toggleTheme() {
  if (html.getAttribute("data-bs-theme") === "dark") {
    html.setAttribute("data-bs-theme", "light");
    themeBtn.textContent = "Dark mode";
    themeBtn.setAttribute("aria-pressed", "false");
  } else {
    html.setAttribute("data-bs-theme", "dark");
    themeBtn.textContent = "Light mode";
    themeBtn.setAttribute("aria-pressed", "true");
  }
}

themeBtn.addEventListener("click", toggleTheme);



// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return "$" + price;
  }
}

// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
function cardHTML(item) {
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <h2 class="h5">${item.title}</h2>
          <p>${item.category}</p>
          <p>${priceLabel(item.price)}</p>
          <button type="button" class="btn btn-primary save-btn"
            data-id="${item.id}" aria-pressed="false">
            Save
          </button>
        </div>
      </div>
    </div>
  `;
}

// - Draw the cards into #tourList with map and join.
const tourList = document.querySelector("#tourList");
tourList.innerHTML = items.map(cardHTML).join("");

// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
//   #savedCount always shows how many items are saved.
const savedCount = document.querySelector("#savedCount");
savedCount.textContent = "0";

function toggleSave(event) {
  const button = event.target.closest(".save-btn");

  if (!button) {
    return;
  }

  button.classList.toggle("is-saved");

  if (button.classList.contains("is-saved")) {
    button.textContent = "Saved";
    button.setAttribute("aria-pressed", "true");
  } else {
    button.textContent = "Save";
    button.setAttribute("aria-pressed", "false");
  }

  savedCount.textContent = tourList.querySelectorAll(".save-btn.is-saved").length;
}

tourList.addEventListener("click", toggleSave);