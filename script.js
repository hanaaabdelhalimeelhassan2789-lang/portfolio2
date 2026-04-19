const products = [
  {
    name: "عطر LORENZO",
    price: 800,
    image: "image/LORENZO.JPG",
  },
  {
    name: "عطر ALFAMONTE",
    price: 980,
    image: "image/ALFAMONTE.JPG",
  },
  {
    name: "عطر PRADA",
    price: 560,
    image: "image/PRADA.JPG",
  },
  {
    name: "عطر ANGELIQUE",
    price: 780,
    image: "image/ANGELIQUE.jpg",
  },

  {
    name: "عطر BLEU",
    price: 900,
    image: "image/BLEU.jpg",
  },

  {
    name: "عطر BOSS",
    price: 700,
    image: "image/BOSS.jpg",
  },

  {
    name: "عطر CHANEL",
    price: 600,
    image: "image/CHANEL.JPG",
  },

  {
    name: "عطر JAGUAR",
    price: 760,
    image: "image/JAGUAR.JPG",
  },

  {
    name: "عطر NO NAME",
    price: 1000,
    image: " image/NO NAME.JPG",
  },

  {
    name: "عطر OBSIDIAN",
    price: 650,
    image: "image/OBSIDIAN.JPG",
  },

  {
    name: "عطر OLENE",
    price: 770,
    image: "image/OLENE.JPG",
  },

  {
    name: "عطر salford&Co",
    price: 2500,
    image: " image/salford&Co.JPG ",
  },

  {
    name: "عطر SAUVAGE",
    price: 6787,
    image: "  image/SAUVAGE.JPG",
  },

  {
    name: "عطر SCUDERIA",
    price: 5500,
    image: "image/SCUDERIA.JPG",
  },
];

let cartCount = 0;

const productsContainer = document.getElementById("products");
const cartCounter = document.getElementById("cart-count");

// عرض المنتجات
products.forEach((product) => {
  const div = document.createElement("div");
  div.classList.add("product");

  div.innerHTML = `
    <img src="${product.image}" />
    <h3>${product.name}</h3>
    <p>${product.price} جنيه</p>
    <button onclick="addToCart()">أضف للسلة</button>
  `;

  productsContainer.appendChild(div);
});

// إضافة للسلة
function addToCart() {
  cartCount++;
  cartCounter.textContent = cartCount;
}
