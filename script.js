const total_productsEl = document.getElementsByClassName("total-products");
const total_unCompletedEl = document.getElementById("total-unCompleted");
const total_completedEl = document.getElementsByClassName("total-completed");

const formEl = document.getElementById("form");
const unitEl = document.getElementById("unit");
const unit_inputEl = document.getElementById("unit-input");
const unit_containerEl = document.getElementById("option-unit");
const unit_input_container = document.getElementById("input-unit");
const progressEl  = document.getElementById('progress')

const productsEl = document.getElementById("products");
let delete_btnEl;

let cart_product = [];
let data = JSON.parse(localStorage.getItem('cart_product'))
data && data.map((cart)=> cart_product.push(cart))
renderProducts()

function product_progress() {

  for (let i = 0; i < total_productsEl.length; i++) {
    total_productsEl[i].textContent = cart_product.length;
  }

  let unCompleted_count = cart_product.filter(
    (product) => product.status === "Un completed",
  ).length;

  total_unCompletedEl.textContent = unCompleted_count < 9? `${unCompleted_count}`: unCompleted_count;
  // total_unCompletedEl.firstElementChild
  let completed_count = cart_product.filter(
      (product) => product.status === "Completed",
    ).length;
  for (let i = 0; i < total_completedEl.length; i++) {
    total_completedEl[i].textContent = completed_count < 9? `${completed_count}`: completed_count;
  }

  if (cart_product.length < 1){
    return;
  }
  progressEl.style.width = `${completed_count / cart_product.length * 100}%` ;
  console.log((completed_count / cart_product.length) * 100) 

  
}

formEl.addEventListener("submit", (e) => {
  e.preventDefault();
  let formData = new FormData(formEl);

  const name = formData.get("product_name");
  const quantity = formData.get("quantity");
  let unit;
  const notes = formData.get("notes");

  if (unitEl.value !== "others") {
    unit = formData.get("unit");
  } else {
    unit = formData.get("unit-input");
  }

  cart_product.push({
    id: Date.now(),
    name,
    quantity,
    unit,
    notes,
    status: "Un completed",
  });

  renderProducts();

  formEl.reset();
  unit_input_container.style.display = "none";
  unit_containerEl.style.display = "block";
});

function renderProducts() {
    
  productsEl.innerHTML = cart_product
    .map(
      (product) =>
        `
            <div class="product${product.status === 'Completed' ? ' is-completed' : ''}">
                <div class="product-info">
                    <input class="checkbox" type="checkbox" ${product.status === 'Completed' ? 'checked' : ''} >
                    <div class="name-status">
                        <h4>${product.quantity}${product.unit} ${product.name}</h4>
                        <div class="status">${product.status}</div>                
                    </div>
                </div>

                <div class="product-actions">
                    <p class="id" style="display: none;">${product.id}</p>
                    <button class="edit-btn">Edit</button>
                    <button class="delete-btn">Delete</button>
                </div>
            </div>
    `,
    )
    .join("");

    localStorage.setItem('cart_product', JSON.stringify(cart_product))


    product_progress();
}



unitEl.addEventListener("change", () => {
  if (unitEl.value === "others") {
    unit_input_container.style.display = "block";
    unit_inputEl.focus() 
    unit_containerEl.style.display = "none";
  }
});

// hundling actions
productsEl.addEventListener("click", (event) => {
  if (event.target.classList.contains("checkbox")) {
    const product_info = event.target.closest(".product-info");

    // find the id of the target task
    const id = product_info.nextElementSibling.firstElementChild;


    cart_product = cart_product.map((product) =>
      parseInt(product.id) === parseInt(id.textContent)
        ? {
            ...product,
            status: 
              product.status === "Un completed" ? "Completed" : "Un completed",
            
          }
        : product,
    );

    renderProducts();

  } 
  else if (event.target.classList.contains("edit-btn")) {
    console.log("later we edit");
  } else if (event.target.classList.contains("delete-btn")) {
    const id = event.target.closest('.product-actions').firstElementChild.textContent;
    cart_product = cart_product.filter((product) => parseInt(product.id) !== parseInt(id) && product )
    console.log(cart_product)
    renderProducts()
  } else {
    console.log("");
  }
});

product_progress();
