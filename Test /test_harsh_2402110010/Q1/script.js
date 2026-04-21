async function getProducts() {
    const response = await fetch('https://dummyjson.com/products');
    const data = await response.json();
    const container = document.getElementById('product-container');
    
    data.products.forEach(item => {
        const div = document.createElement('div');
        div.className = 'card';
        div.innerHTML = `
            <img src="${item.thumbnail}">
            <div class="brand">${item.brand || 'No Brand'}</div>
            <div class="category">Category: ${item.category}</div>
            <div class="rating">Rating: ${item.rating}</div>
            <div class="desc">${item.description}</div>
            <div class="price">$${item.price}</div>
            <div class="return">${item.returnPolicy}</div>
        `;
        container.appendChild(div);
    });
}
getProducts();