let allProducts = [];
let workingProducts = [];

async function getProductsData() {
    try {
        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const { products } = await response.json();


        allProducts = products;
         workingProducts = [...allProducts];

        renderCards(workingProducts);

    } catch (error) {
        console.error("Failed to fetch products:", error);
    }
}

getProductsData();

function renderCards(products) {

    const container = document.getElementById("container");

    container.innerHTML = "";

    products.forEach((product) => {
        const {
            id,
            title,
            description,
            price,
            discountPercentage,
            thumbnail
        } = product;

        container.innerHTML += `

            <a href="single.html?id=${id}">
                <div class="card">
                    <img src="${thumbnail}" alt="${title}">
                    
                    <h2 class="price">
                        ${title}
                        <i class="fa-regular fa-heart"></i>
                    </h2>

                    <p class="description">${description}</p>

                    <div class="price_container">
                        <p class="location">Rs ${price}</p>
                        <p class="discount">${discountPercentage}%</p>
                    </div>
                </div>
            </a>
        `;
    });

}
function updateUI() {

    if (!allProducts.length) 
        
        return;

    let data = [...allProducts];

   
    const value = searchInput.value.trim().toLowerCase();
    if (value) {
        data = data.filter(product =>
            product.title.toLowerCase().includes(value)
        );
    }


    const sortValue = option.value;
    if (sortValue === "low") {
        data.sort((a, b) => a.price - b.price);
    } 
    else if (sortValue === "high") {
        data.sort((a, b) => b.price - a.price);
    }

      
    if (data.length === 0) {
        document.getElementById("container").innerHTML = `
            <h2>No Products Found 😕</h2>
        `;
        return;
    }


    renderCards(data);
}

searchInput.addEventListener("input", updateUI);
option.addEventListener("change", updateUI);