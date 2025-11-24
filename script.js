// Reusable function to print rows in table
function displayData(source, items, key) {
  const output = document.getElementById("output");

  items.forEach(item => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${source}</td>
      <td>${item[key]}</td>
    `;
    output.appendChild(row);
  });
}

// --------------- PROMISE FUNCTIONS ----------------

function PromiseAPI1() {
  return new Promise((resolve) => {
    setTimeout(() => {
      fetch("https://dummyjson.com/posts")
        .then(res => res.json())
        .then(data => {
          displayData("Posts API", data.posts, "title");
          resolve(true);        // promise resolved
        });
    }, 1000);     // 1 sec delay
  });
}

function PromiseAPI2(prevResolved) {
  return new Promise((resolve) => {
    if (prevResolved) {
      setTimeout(() => {
        fetch("https://dummyjson.com/products")
          .then(res => res.json())
          .then(data => {
            displayData("Products API", data.products, "title");
            resolve(true);
          });
      }, 2000);   // 2 sec delay
    }
  });
}

function PromiseAPI3(prevResolved) {
  return new Promise((resolve) => {
    if (prevResolved) {
      setTimeout(() => {
        fetch("https://dummyjson.com/todos")
          .then(res => res.json())
          .then(data => {
            displayData("Todos API", data.todos, "todo");
            resolve(true);
          });
      }, 3000);   // 3 sec delay
    }
  });
}

// --------------- START CHAIN ON BUTTON CLICK ----------------

function startChain() {
  document.getElementById("status").textContent = "Loading API 1...";

  PromiseAPI1()
    .then((res1) => {
      document.getElementById("status").textContent = "API 1 Loaded → API 2 Loading...";
      return PromiseAPI2(res1);
    })
    .then((res2) => {
      document.getElementById("status").textContent = "API 2 Loaded → API 3 Loading...";
      return PromiseAPI3(res2);
    })
    .then(() => {
      document.getElementById("status").textContent = "All APIs Loaded Successfully ✔";
    });
}
