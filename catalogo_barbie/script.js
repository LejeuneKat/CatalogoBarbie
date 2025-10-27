const productos = [
    {
        nombre: 'Barbie Científica',
        descripcion: 'Muñeca Barbie con bata de laboratorio, gafas y accesorios científicos.',
        precio: 734.25,
        imagen: 'barbie1.jpg' 
    },
    {
        nombre: 'Barbie Artista',
        descripcion: 'Muñeca Barbie con pinceles, paleta de colores y caballete para desarrollar la creatividad.',
        precio: 1115.50,
        imagen: 'barbie2.jpg'
    },
    {
        nombre: 'Barbie Princesa Encantada',
        descripcion: 'Muñeca Barbie vestida como princesa con accesorios de joyería y corona brillante.',
        precio: 539.00,
        imagen: 'barbie3.jpg'
    },
    {
        nombre: 'Barbie Aventurera',
        descripcion: 'Barbie lista para explorar con mochila y botas de aventura, ideal para juegos imaginativos.',
        precio: 972.00,
        imagen: 'barbie4.jpg'
    }
];

const catalogo = document.getElementById('Catalogo');

function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';

    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;

    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;

    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;
    
    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';

    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);
    card.appendChild(boton);

    return card;
}

function renderizarCatalogo() {
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}

window.onload = renderizarCatalogo;
