let list = [];

async function init() {
    const res = await fetch('https://dummyjson.com/products');
    const data = await res.json();
    list = data.products;
    render(list);
}

function render(arr) {
    const body = document.getElementById('content');
    body.innerHTML = arr.map(i => `
        <tr>
            <td>${i.id}</td>
            <td>${i.title}</td>
            <td>${i.category}</td>
            <td>$${i.price}</td>
            <td>${i.rating}</td>
            <td>${i.stock}</td>
            <td>${i.brand || 'N/A'}</td>
            <td>${i.availabilityStatus}</td>
        </tr>
    `).join('');
}

function sort(asc) {
    const sorted = [...list].sort((a, b) => asc ? a.price - b.price : b.price - a.price);
    render(sorted);
}

init();