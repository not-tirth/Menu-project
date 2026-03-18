let input = document.getElementById("searchInput");
let button = document.getElementById("searchBtn");
let recipes = document.getElementById("recipes");

// Event
button.onclick = findRecipes;

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") findRecipes();
});

//main

function findRecipes() {
  let food = input.value.trim();
  if (!food) return;

  getRecipes(food)
    .then((data) => {
      if (data.length) {
        showRecipes(data);
      } else {
        recipes.innerHTML = "<p>No recipes found</p>";
      }
    })
    .catch(() => {
      recipes.innerHTML = "<p>Error loading data</p>";
    });
}

//API
function getRecipes(food) {
  let url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${food}`;

  return fetch(url)
    .then((res) => res.json())
    .then((data) => data.meals || []);
}

// recipes
function showRecipes(data) {
  let recipe = "";

  data.forEach(function (item) {
    recipe += `
      <div class="recipe">
        <h3>${item.strMeal}</h3>
        <img src="${item.strMealThumb}" width="200"><br>
        <b>Ingredients:</b>
        <ul>
          ${getIngredients(item)
            .map(function (i) {
              return `<li>${i}</li>`;
            })
            .join("")}
        </ul>
      </div>
    `;
  });

  recipes.innerHTML = recipe;
}

// ingredients
function getIngredients(item) {
  let list = [];

  for (let i = 1; i <= 20; i++) {
    if (item["strIngredient" + i]) {
      list.push(item["strIngredient" + i]);
    }
  }

  return list;
}
