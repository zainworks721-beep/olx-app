function getURL() {

    let url = new URLSearchParams(window.location.search)
    let id = url.get("id")

    getSingleProduct(id)
}

getURL()


async function getSingleProduct(id) {

    try {

        const response = await fetch(`https://dummyjson.com/products/${id}`);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();
       

        renderSingleProduct(data);

    } catch (error) {
        console.error("Failed to fetch product:", error);
    }
}


function renderSingleProduct(data) {

    const container = document.getElementById("container");

    const {
        title,
        description,
        category,
        price,
        discountPercentage,
        rating,
        stock,
        tags,
        brand,
        sku,
        weight,
        warrantyInformation,
        shippingInformation,
        availabilityStatus,
        returnPolicy,
        minimumOrderQuantity,
        thumbnail,
        reviews,
        dimensions: { width, height, depth },
        meta: { createdAt, updatedAt, barcode, qrCode }
    } = data;



    const img = document.getElementById("img");


    img.innerHTML = `

<img id="mainImage" src="${thumbnail}" alt="Product Image">

<button class="slider-btn prev-btn">❮</button>
<button class="slider-btn next-btn">❯</button>

`;

    container.innerHTML = `
        <div class="product-details-container">
            <div class="product-header">
                <div>
                    <h1 class="price">$${price}</h1>
                    <h2 class="product-title">${title}</h2>
                </div>

                <div class="header-actions">
                    <i class="fa-regular fa-heart"></i>
                    <i class="fa-solid fa-share-nodes"></i>
                </div>
            </div>

            <div class="product-meta">
                <div class="location">
                    <i class="fa-solid fa-location-dot"></i>
                    <span>${brand}</span>
                </div>
                <span class="shipping">${shippingInformation}</span>
            </div>

            <section class="details-section">
                <h3>Details</h3>

                <div class="details-grid">
                    <div class="detail-box">
                        <span>Brand</span>
                        <strong>${brand}</strong>
                    </div>

                    <div class="detail-box">
                        <span>Category</span>
                        <strong>${category}</strong>
                    </div>

                    <div class="detail-box">
                        <span>Availability</span>
                        <strong>${availabilityStatus}</strong>
                    </div>

                    <div class="detail-box">
                        <span>Rating</span>
                        <strong>${rating} ★</strong>
                    </div>

                    <div class="detail-box">
                        <span>Stock</span>
                        <strong>${stock} Units</strong>
                    </div>

                    <div class="detail-box">
                        <span>SKU</span>
                        <strong>${sku}</strong>
                    </div>

                    <div class="detail-box">
                        <span>Warranty</span>
                        <strong>${warrantyInformation}</strong>
                    </div>

                    <div class="detail-box">
                        <span>Minimum Order</span>
                        <strong>${minimumOrderQuantity} Units</strong>
                    </div>
                </div>
            </section>

            <section class="description-section">
                <h3>Description</h3>
                <p>${description}</p>

                <ul class="product-features">
                    <li>Weight: ${weight}g</li>
                    <li>Discount: ${discountPercentage}%</li>
                    <li>Dimensions: ${width} × ${height} × ${depth} cm</li>
                    <li>${returnPolicy}</li>
                    <li>Barcode: ${barcode}</li>
                </ul>
            </section>
        </div>
    `;
}



