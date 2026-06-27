document.addEventListener('DOMContentLoaded', () => {
  const recommendationForm = document.getElementById('recommendation-form');
  const recommendationsList = document.getElementById('recommendations-list');
  const popup = document.getElementById('popup');
  const closePopupBtn = document.getElementById('close-popup');

  // Task 3: showPopup is triggered only when a new recommendation is submitted
  function showPopup() {
    popup.classList.remove('hidden');
  }

  function hidePopup() {
    popup.classList.add('hidden');
  }

  recommendationForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('rec-name');
    const messageInput = document.getElementById('rec-message');

    const name = nameInput.value.trim();
    const message = messageInput.value.trim();

    if (name && message) {
      // Create new recommendation element
      const newRec = document.createElement('div');
      newRec.classList.add('recommendation');
      
      const recText = document.createElement('p');
      recText.textContent = `"${message}"`;
      
      const recAuthor = document.createElement('h4');
      recAuthor.textContent = `- ${name}`;

      newRec.appendChild(recText);
      newRec.appendChild(recAuthor);

      // Add to list
      recommendationsList.appendChild(newRec);

      // Clear form
      nameInput.value = '';
      messageInput.value = '';

      // Task 3: Show popup successfully on submission
      showPopup();
    }
  });

  closePopupBtn.addEventListener('click', hidePopup);

  // Close popup if clicked outside
  popup.addEventListener('click', (e) => {
    if (e.target === popup) {
      hidePopup();
    }
  });
});
