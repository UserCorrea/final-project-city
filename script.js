    // CATEGORY FILTER
// Click a category (Zocalo, Lake, Street, City, Allyway) and every photo
// that is NOT in that category turns black and white.
// Click the same category again to bring all the colors back.

// 1. Find all the filter buttons and all the photo buttons on the page
var filterButtons = document.querySelectorAll(".filter-button");
var photoButtons = document.querySelectorAll(".photo-button");

// 2. Remember which category is chosen ("" means none)
var chosenCategory = "";

// 3. This function updates the page for the chosen category
function updatePage() {

  // Loop through every filter button
  for (var i = 0; i < filterButtons.length; i++) {
    var filterButton = filterButtons[i];

    if (filterButton.dataset.category === chosenCategory) {
      filterButton.classList.add("selected");
    } else {
      filterButton.classList.remove("selected");
    }
  }

  // Loop through every photo
  for (var j = 0; j < photoButtons.length; j++) {
    var photoButton = photoButtons[j];

    // Each photo lists its categories, like "street city"
    var photoCategories = photoButton.dataset.categories;

    if (chosenCategory === "") {
      // No category chosen, so show every photo in color
      photoButton.classList.remove("dimmed");
    } else if (photoCategories.includes(chosenCategory)) {
      // This photo belongs to the chosen category, so keep the color
      photoButton.classList.remove("dimmed");
    } else {
      // This photo is in a different category, so turn it black and white
      photoButton.classList.add("dimmed");
    }
  }
}

// 4. When a filter button is clicked, choose that category
for (var k = 0; k < filterButtons.length; k++) {
  filterButtons[k].addEventListener("click", function (event) {
    var clickedCategory = event.currentTarget.dataset.category;

    if (clickedCategory === chosenCategory) {
      chosenCategory = "";               // clicked the same one again, so clear it
    } else {
      chosenCategory = clickedCategory;  // choose the new category
    }

    updatePage();
  });
}