const inputText = document.querySelector("#todo-input");
const buttonAdd = document.querySelector(".add-btn");
const taskContainer = document.querySelector(".task-container");

buttonAdd.addEventListener("click", function () {
  let text = inputText.value.trim();

  if (text && text !== "") {
    // Make sure there's some text to add
    const html = `
      <div class="task">
        <input type="checkbox" class="checkbox"/>
        <p>${text}</p>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    taskContainer.insertAdjacentHTML("afterbegin", html);
    inputText.value = ""; // Clear the input field

    const newDltBtn = taskContainer.querySelector(
      ".task:first-child .delete-btn"
    );

    newDltBtn.addEventListener("click", function () {
      newDltBtn.closest(".task").remove();
    });

    const checkbox = taskContainer.querySelector(".task:first-child .checkbox");

    checkbox.addEventListener("change", function () {
      const taskText = checkbox.closest(".task").querySelector("p");
      if (checkbox.checked) {
        taskText.style.textDecoration = "line-through";
      } else {
        taskText.style.textDecoration = "none";
      }
    });
  }
});
