const API_KEY = "80ee30f397c64f79b1027794e7e5c8e3";

async function searchRecipes() {
  const query = document.getElementById("query").value;
  const diet = document.getElementById("diet").value;
  const calories = document.getElementById("calories").value;

  let url = `https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&query=${query}&addRecipeNutrition=true`;

  if (diet) url += `&diet=${diet}`;
  if (calories) url += `&maxCalories=${calories}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("API error");
    }

    const data = await response.json();

    displayResults(data.results);

  } catch (error) {
    document.getElementById("results").innerHTML =
      "<p>⚠️ Error fetching data. Try again later.</p>";
  }
}

function displayResults(recipes) {
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "";

  if (recipes.length === 0) {
    resultsDiv.innerHTML = "<p>No meals found.</p>";
    return;
  }

  recipes.forEach(recipe => {
    const nutrients = recipe.nutrition?.nutrients || [];

    const calories = nutrients.find(n => n.name === "Calories")?.amount || "N/A";
    const protein = nutrients.find(n => n.name === "Protein")?.amount || "N/A";

    const card = `
      <div class="card">
        <h3>${recipe.title}</h3>
        <img src="${recipe.image}" width="200">
        <p>🔥 Calories: ${calories}</p>
        <p>💪 Protein: ${protein}g</p>
      </div>
    `;

    resultsDiv.innerHTML += card;
  });
}