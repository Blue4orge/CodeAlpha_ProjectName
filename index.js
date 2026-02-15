alert("JS is connected");

const filterItems = document.querySelectorAll(".list");
const images = document.querySelectorAll(".gallery img");

filterItems.forEach(item => {

  item.addEventListener("click", () => {
    const filter = item.dataset.filter.toLowerCase();

    filterItems.forEach(li => li.classList.remove("active"));
    item.classList.add("active");

  
    images.forEach(img => {
      const category = img.dataset.category.toLowerCase();

      if (filter === "all" || category === filter) {
        img.classList.remove("hide");
      } else {
        img.classList.add("hide");
      }
    });
  });

  item.addEventListener("keydown", e => {
    if (e.key === "Enter") {
      item.click();
    }
  });
});










