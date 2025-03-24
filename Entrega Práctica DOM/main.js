const products = [
    {
        name: 'HP Essentials 255 G8 AMD',
        price: 289,
        stars: 4,
        reviews: 250,
        seller: 'PcComponents',
        marca: 'HP',
        disco: 256,
        image: 'https://thumb.pccomponentes.com/w-300-300/articles/1005/10057282/1639-hp-essential-255-g8-amd-3020e-8gb-256gb-ssd-156.jpg'
    },
    {
        name: 'MacBook Pro M2 512GB',
        price: 1499,
        stars: 5,
        reviews: 180,
        seller: 'Apple',
        marca: 'Apple',
        disco: 512,
        image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
    },
    {
        name: 'Dell XPS 15 1TB SSD',
        price: 1799,
        stars: 4,
        reviews: 95,
        seller: 'Dell',
        marca: 'Dell',
        disco: 1000,
        image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
    },
    {
        name: 'Asus ROG Zephyrus 1TB',
        price: 1999,
        stars: 4,
        reviews: 120,
        seller: 'Asus',
        marca: 'Asus',
        disco: 1000,
        image: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
    },
    // Añade más productos con los campos marca y disco...
];

function renderProducts(productsToRender) {
    const container = document.getElementById('productos-container');
    container.innerHTML = '';

    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'producto';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="precio">€${product.price}</p>
            <p><strong>Marca:</strong> ${product.marca}</p>
            <p><strong>Disco:</strong> ${product.disco}GB SSD</p>
            <p>⭐ ${product.stars} (${product.reviews} reseñas)</p>
        `;
        container.appendChild(productCard);
    });
}

function aplicarFiltros() {
    const marcaSeleccionada = document.getElementById('marca').value;
    const discoSeleccionado = document.getElementById('disco').value;
    const precioMaximo = document.getElementById('precio').value;

    const filteredProducts = products.filter(product => {
        return (marcaSeleccionada === 'todas' || product.marca === marcaSeleccionada) &&
               (discoSeleccionado === 'todas' || product.disco >= parseInt(discoSeleccionado)) &&
               (product.price <= parseInt(precioMaximo));
    });

    renderProducts(filteredProducts);
}

document.getElementById('btn-filtrar').addEventListener('click', aplicarFiltros);

document.getElementById('btn-reset').addEventListener('click', () => {
    document.getElementById('marca').value = 'todas';
    document.getElementById('disco').value = 'todas';
    document.getElementById('precio').value = 1000;
    document.getElementById('precio-valor').textContent = '€1000';
    renderProducts(products);
});

document.getElementById('precio').addEventListener('input', (e) => {
    document.getElementById('precio-valor').textContent = `€${e.target.value}`;
});

document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
});