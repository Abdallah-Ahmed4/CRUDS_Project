let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit_btn = document.getElementById("submit");

let search_input = document.getElementById("search");
let Btn_Title = document.getElementById("by-title");
let Ben_Category = document.getElementById("by-Category");

let mood = "create";
let temp;
let searchMode = "title";

// ================= TOTAL =================
function Total() {
    if (price.value != "") {
        let Total_price =
            +price.value +
            +taxes.value +
            +ads.value -
            +discount.value;

        total.innerHTML = Total_price;
          total.style.backgroundColor = "rgb(31, 139, 31)";
    } else {
        total.innerHTML = "";
            total.style.backgroundColor = "brown";
    }


}

// ================= LOCAL STORAGE =================
let new_Product;

if (localStorage.product) {
    new_Product = JSON.parse(localStorage.product);
} else {
    new_Product = [];
}

// ================= VALIDATION =================
function check() {
    if (
        title.value === "" ||
        price.value === "" ||
        category.value === ""
    ) {
        alert("Please enter data");
        return false;
    }
    return true;
}

// ================= CLEAR =================
function clearInputs() {
    title.value = "";
    price.value = "";
    taxes.value = "";
    ads.value = "";
    discount.value = "";
    total.innerHTML = "";
    count.value = "";
    category.value = "";
}

// =============================
function row(i){
    return `
        <tr>
            <td>${i + 1}</td>
            <td>${new_Product[i].title}</td>
            <td>${new_Product[i].price}</td>
            <td>${new_Product[i].taxes}</td>
            <td>${new_Product[i].ads}</td>
            <td>${new_Product[i].discount}</td>
            <td>${new_Product[i].total}</td>
            <td>${new_Product[i].category}</td>

            <td><button onclick="update(${i})">update</button></td>
            <td><button onclick="Delete(${i})">delete</button></td>
        </tr>
    `;
}

// ================= SHOW DATA =================
function showData() {

    let table = "";

    for (let i = 0; i < new_Product.length; i++) {
        table += row(i);
    }

    document.getElementById("tbody").innerHTML = table;

    let deleteAllContainer =
        document.getElementById("deleteAll");

    if (new_Product.length > 0) {
        deleteAllContainer.innerHTML = `
            <button onclick="deleteAll()">
                Delete All (${new_Product.length})
            </button>
        `;
    } else {
        deleteAllContainer.innerHTML = "";
    }
}

// ================= CREATE / UPDATE =================
submit_btn.addEventListener("click", function () {

    if (!check()) return;

    let newPro = {
        title: title.value,
        price: price.value,
        taxes: taxes.value,
        ads: ads.value,
        discount: discount.value,
        total: total.innerHTML,
        count: count.value,
        category: category.value,
    };

    if (mood === "create") {

        for (let i = 0; i < (newPro.count > 1 ? newPro.count : 1); i++) {
            new_Product.push({...newPro});
        }

    } else {

        new_Product[temp] = newPro;

        mood = "create";
        submit_btn.innerHTML = "Create";
        count.style.display = "block";
    }

    localStorage.setItem("product", JSON.stringify(new_Product));

    clearInputs();
    showData();
});

// ================= UPDATE =================
function update(i) {

    title.value = new_Product[i].title;
    price.value = new_Product[i].price;
    taxes.value = new_Product[i].taxes;
    ads.value = new_Product[i].ads;
    discount.value = new_Product[i].discount;
    category.value = new_Product[i].category;

    Total();

    count.style.display = "none";

    submit_btn.innerHTML = "Update";

    mood = "update";
    temp = i;

    scroll({
        top: 0,
        behavior: "smooth"
    });
}

// ================= DELETE =================
function Delete(i) {

    new_Product.splice(i, 1);
    localStorage.setItem("product", JSON.stringify(new_Product));
    showData();
}

// ================= DELETE ALL =================
function deleteAll() {

    localStorage.removeItem("product");
    new_Product = [];
    showData();
}

// ================= SEARCH =================
function searchData(){

    let table = "";
    let value = search_input.value.toLowerCase();

    for (let i = 0; i < new_Product.length; i++) {

        if (searchMode === "title") {

            if (new_Product[i].title.toLowerCase().includes(value)) {
                table += row(i);
            }

        } else if (searchMode === "category") {

            if (new_Product[i].category.toLowerCase().includes(value)) {
                table += row(i);
            }
        }
    }

    document.getElementById("tbody").innerHTML = table;
}

// =================================

search_input.addEventListener("keyup", searchData);

Btn_Title.onclick = function () {
    searchMode = "title";
    searchData();
};

Ben_Category.onclick = function () {
    searchMode = "category";
    searchData();
};


window.onload = function () {
    showData();
};