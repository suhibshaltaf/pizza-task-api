const xhr = new XMLHttpRequest();
xhr.open("GET", "https://forkify-api.herokuapp.com/api/search?q=pizza");
xhr.send();

xhr.onreadystatechange = function() {
    if (xhr.readyState == 4) {
        const response = JSON.parse(xhr.responseText);
        const data = response.recipes;  
         const result=data.map( (recipe)=>{
            return `
                         <div class='col-md-4 text-center py-5'>
           <div class='card' >
  <img src='${recipe.image_url}' class='card-img-top' alt='...'>
 <div class="card-body text-center">
  <h5 class="card-title text-truncate">
    ${recipe.title}
  </h5>

  <h6 class="card-text text-uppercase text-muted">
   the  Social Rank: ${recipe.social_rank}
  </h6>
  <a 
                href="#"
                class="btn btn-primary btn-sm mt-2"
                onclick="getRecipeById('${recipe.recipe_id}')"
              >
                View Recipe
              </a>
 
</div>
</div>
        </div>
         ` 
        }).join(' ');


            document.querySelector(".container  .row ").innerHTML=result;

        console.log(result  );
         
    }
                 
}
function getRecipeById(id) {
  const xhr = new XMLHttpRequest();
  xhr.open(
    "GET",
    `https://forkify-api.herokuapp.com/api/get?rId=${id}`
  );
  xhr.send();

  xhr.onreadystatechange = function () {
    if (xhr.readyState == 4) {
      const response = JSON.parse(xhr.responseText);
      const recipe = response.recipe;

      const detailsDiv = document.getElementById("recipeDetails");

      detailsDiv.innerHTML = `
        <div class="card mt-4">
          <img src="${recipe.image_url}" class="card-img-top">

          <div class="card-body">
            <h3>${recipe.title}</h3>

            <h6 class="text-uppercase text-muted">Ingredients</h6>
            <ul>
              ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
            </ul>

            <a href="${recipe.source_url}" target="_blank" class="btn btn-success">
              Original Recipe
            </a>
          </div>
        </div>
      `;

      detailsDiv.scrollIntoView({
        behavior: "smooth"
      });
    }
  };
}

