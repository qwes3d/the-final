import"./modulepreload-polyfill-B5Qt9EMX.js";const i="favorite_recipes";function a(){return JSON.parse(localStorage.getItem(i))||[]}function r(t,e=!0){const n=document.createElement("div");return n.classList.add("recipe-card"),n.innerHTML=`
    <img src="${t.image}" alt="${t.title}" />
    <h3>${t.title}</h3>
    <p><strong>Ready in:</strong> ${t.readyInMinutes} mins</p>
    <button class="view-detail">View Details</button>
    ${e?'<button class="add-favorite">Add to Favorites</button>':""}
  `,n}function l(t){const e=document.createElement("div");e.classList.add("modal"),e.innerHTML=`
    <div class="modal-content">
      <span class="close">&times;</span>
      <h2>${t.title}</h2>
      <img src="${t.image}" alt="${t.title}" />
      <p><strong>Ready in:</strong> ${t.readyInMinutes} mins</p>
      <p><strong>Servings:</strong> ${t.servings}</p>
      <p><strong>Ingredients:</strong></p>
      <ul>
        ${t.extendedIngredients.map(n=>`<li>${n.original}</li>`).join("")}
      </ul>
      <a href="${t.sourceUrl}" target="_blank">View Full Recipe</a>
    </div>
  `,document.body.appendChild(e),e.querySelector(".close").onclick=()=>e.remove()}const o=document.querySelector("#favorites"),s=a();s.length===0&&(o.innerHTML="<p>No favorites yet.</p>");s.forEach(t=>{const e=r(t,!1);e.querySelector(".view-detail").onclick=()=>l(t),o.appendChild(e)});
