// Sélection des éléments du formulaire
const form = document.querySelector("#comment-form");
const nameInput = document.querySelector("#name-input");
const commentInput = document.querySelector("#comment-input");

//Affiche la liste des commentaires
const commentsList = document.querySelector("#comments-list");
// Rénitialise les champs à remplir 
const emptyMessage = document.querySelector("#empty-message");
function updateEmptyMessage() {
  if (commentsList.children.length === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }
}


// Créer une carte commentaire (nom, texte, bouton Supprimer)
function createCommentCard(author, text) {
  const card = document.createElement("div");
  card.className = "comment";

  const authorElement = document.createElement("p");
  authorElement.className = "author";
  authorElement.textContent = author;

  const textElement = document.createElement("p");
  textElement.className = "text";
  textElement.textContent = text;

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "btn-delete";
  deleteButton.textContent = "🗑️Supprimer";
  deleteButton.addEventListener("click", function () {
    card.remove();
    updateEmptyMessage();
  });

  card.appendChild(authorElement);
  card.appendChild(textElement);
  card.appendChild(deleteButton);

  return card;
}

//selection du message erreur
const errorMessage = document.querySelector("#error-message");

// Afficher un message d'erreur sous le formulaire
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.add("visible");
}
// Masquer le message d'erreur
function hideError() {
  errorMessage.textContent = "";
  errorMessage.classList.remove("visible");
}

//Verification des prerequis
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const comment = commentInput.value.trim();

  if (name.length < 2) {
    showError("Le nom doit contenir au moins 2 caractères.");
    return;
  }

  if (comment.length < 10) {
    showError("Le commentaire doit contenir au moins 10 caractères.");
    return;
  }

  hideError();

  const card = createCommentCard(name, comment);
  commentsList.prepend(card);
  updateEmptyMessage();

  form.reset();
  nameInput.focus();
});

updateEmptyMessage();
