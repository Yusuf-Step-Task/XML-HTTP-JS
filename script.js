
const products = document.getElementById("products");
fetch("https://fakestoreapi.com/products")
    .then((response) => {
        if (!response.ok) {
            throw new Error("API Error !!!");
        }
        return response.json();
    })
    .then((data) => {
        data.forEach((item) => {
            products.innerHTML += `
                <div class="card">
                    <img src="${item.image}" alt="${item.title}">
                    <h3>${item.title}</h3>
                    <p><b>Category:</b> ${item.category}</p>
                    <p class="description">
                        ${item.description}
                    </p>
                    <p class="price">
                        Price: $${item.price}
                    </p>
                    <p>
                        <b>Rating:</b> ${item.rating.rate} / 5
                    </p>
                    <p>
                        <b>Count:</b> ${item.rating.count}
                    </p>
                </div>
            `;
        });

    })
    .catch((error) => {
        console.log(error.message);
    });
