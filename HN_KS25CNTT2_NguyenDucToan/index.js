let products = JSON.parse(localStorage.getItem("products")) || [];
let editingId = null;
const total = document.getElementById("totalBadge");
const searchInput = document.getElementById("searchInput");
const sort = document.getElementById("sortSelect");
const page = document.getElementById("pageSz");
const form = document.getElementById("formTitle");
const editId = document.getElementById("editId");
const name = document.getElementById("iName");
const price = document.getElementById("iPrice");
const stock = document.getElementById("iStock");
const submitBtn = document.getElementById("btnSubmit");
const body = document.getElementById("tbody");
function resetForm() {
    name.value = "";
    price.value = "";
    stock.value = "";
    editingId = null;
    form.textContent = "Thêm sản phẩm mới";
    submitBtn.textContent = "Thêm sản phẩm";
}
function renderProduct(list = products) {
    if (products.length === 0) {
        body.innerHTML = `
                    <tr>
                        <td colspan="5" class="empty"><p>📭 Chưa có sản phẩm nào. Hãy thêm sản phẩm đầu tiên!</p></td>
                    </tr>
                `;
    } else {
        body.innerHTML = "";
        list.forEach(product => {
            body.innerHTML += `
                        <tr>
                            <td>${product.id}</td>
                            <td class="td-name">${product.name}</td>
                            <td class="td-price">${product.price}</td>
                            <td class="center" style="font-weight: 700">${product.stock}</td>
                            <td>
                                <div class="td-actions">
                                    <button class="btn btn-sm btn-edit" onclick="updateProduct(${product.id})">✏ Sửa</button>
                                    <button class="btn btn-sm btn-del" onclick="deleteProduct(${product.id})">✕ Xóa</button>
                                </div>
                            </td>
                        </tr>
                    `;
        });
    }
}
function submitForm() {
    let nameInput = name.value.trim();
    let priceInput = price.value;
    let stockInput = stock.value;
    if (!nameInput) {
        alert("Vui lòng nhập tên sản phẩm.");
        return;
    }
    const isExist = products.some(product =>
        product.name.toLowerCase() === nameInput.toLowerCase() &&
        product.id !== editingId
    );
    if(isExist){
        alert("Tên sản phẩm đã tồn tại.");
        return;
    }
    if (isNaN(priceInput) || priceInput <= 0) {
        alert("Giá phải là số dương lớn hơn 0.");
        return;
    }
    if (isNaN(stockInput) || stockInput < 0) {
        alert("Tồn kho phải là số nguyên lớn hơn hoặc bằng 0.");
        return;
    }
    if (editingId) {
        const product = products.find(product => product.id === editingId);
        product.name = nameInput;
        product.price = priceInput;
        product.stock = stockInput;
        editingId = null;
        form.textContent = "🎵 Thêm sản phẩm mới";
        submitBtn.textContent = "Thêm sản phẩm";
        localStorage.setItem("products", JSON.stringify(products));
        resetForm();
        renderProduct();
    } else {
        const newProduct = {
            id: products.length ? products[products.length - 1].id + 1 : 1,
            name: nameInput,
            price: priceInput,
            stock: stockInput
        };
        products.push(newProduct);
        alert("Thêm sản phẩm thành công!");
        localStorage.setItem("products", JSON.stringify(products));
        resetForm();
        renderProduct();
        updateStats();
    }
}

function updateProduct(isUpdate) {
    const updateId = products.find(product => product.id === isUpdate);
    name.value = updateId.name;
    price.value = updateId.price;
    stock.value = updateId.stock;
    form.textContent = "Chỉnh sửa sản phẩm";
    submitBtn.textContent = "Lưu thay đổi";
    editingId = isUpdate;
    name.focus();
}

function deleteProduct(isDelete) {
    const isConfirm = confirm("🗑️ Bạn có chắc muốn xóa sản phẩm này không?");
    if (isConfirm) {
        products = products.filter(product => product.id !== isDelete);
        alert("Xóa sản phẩm thành công!");
        localStorage.setItem("products", JSON.stringify(products));
        renderProduct();
        updateStats();
    }
}

function searchProduct() {
    const keyword = searchInput.value.toLowerCase().trim();
    const searchProduct = products.filter(product => product.name.toLowerCase().includes(keyword));
    renderProduct(searchProduct);
}
searchInput.addEventListener("input", searchProduct);

function updateStats() {
    total.textContent = products.length + " sản phẩm";
}
renderProduct();
updateStats();