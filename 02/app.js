const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
      <rect width="400" height="400" fill="#f3f4f6"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#9ca3af" font-family="sans-serif" font-size="22">No Image</text>
    </svg>`
  );

// รายการสินค้าเริ่มต้น 12 รายการ (หมวดละ 3 ชิ้น)
const DEFAULT_PRODUCTS = [
  {
    id: 1,
    name: "เสื้อยืดมินิมอลสีขาว",
    category: "เสื้อผ้า",
    price: 290,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "เสื้อเชิ้ตโอเวอร์ไซส์",
    category: "เสื้อผ้า",
    price: 590,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "เสื้อฮู้ดสีเทา",
    category: "เสื้อผ้า",
    price: 790,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "รองเท้าผ้าใบสีขาว",
    category: "รองเท้า",
    price: 1250,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 5,
    name: "รองเท้าวิ่งน้ำหนักเบา",
    category: "รองเท้า",
    price: 1890,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 6,
    name: "รองเท้าหนังลำลอง",
    category: "รองเท้า",
    price: 1650,
    image: "https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 7,
    name: "กระเป๋าผ้าแคนวาส",
    category: "กระเป๋า",
    price: 350,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 8,
    name: "กระเป๋าเป้สะพายหลัง",
    category: "กระเป๋า",
    price: 990,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 9,
    name: "กระเป๋าสะพายข้างหนัง",
    category: "กระเป๋า",
    price: 750,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 10,
    name: "หมวกแก๊ปสีดำ",
    category: "อุปกรณ์เสริม",
    price: 190,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 11,
    name: "แว่นกันแดดทรงคลาสสิก",
    category: "อุปกรณ์เสริม",
    price: 450,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 12,
    name: "นาฬิกาข้อมือสายหนัง",
    category: "อุปกรณ์เสริม",
    price: 1490,
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80"
  }
];

function getProductImage(product) {
  return product && product.image ? product.image : FALLBACK_IMAGE;
}

function getProducts() {
  const saved = localStorage.getItem("products");
  if (!saved) {
    localStorage.setItem("products", JSON.stringify(DEFAULT_PRODUCTS));
    return DEFAULT_PRODUCTS;
  }
  return JSON.parse(saved);
}

function saveProducts(products) {
  try {
    localStorage.setItem("products", JSON.stringify(products));
    return true;
  } catch (err) {
    alert("พื้นที่จัดเก็บ localStorage เต็ม ลองลบรูปบางรายการหรือใช้ลิงก์ URL แทนครับ");
    return false;
  }
}

function resetProductsToDefault() {
  localStorage.setItem("products", JSON.stringify(DEFAULT_PRODUCTS));
}

function getCart() {
  const saved = localStorage.getItem("cart");
  return saved ? JSON.parse(saved) : [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(productId) {
  const products = getProducts();
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const cart = getCart();
  const existingItem = cart.find(item => item.id === productId);
  if (existingItem) {
    existingItem.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: getProductImage(product),
      qty: 1
    });
  }
  saveCart(cart);
  alert(`เพิ่ม "${product.name}" ลงตะกร้าแล้ว`);
}

function updateCartBadge() {
  const badge = document.getElementById("navCartCount");
  if (!badge) return;
  const cart = getCart();
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  badge.textContent = totalCount;
}

function compressImageFile(file, maxSize = 600, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxSize || height > maxSize) {
          if (width >= height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

document.addEventListener("DOMContentLoaded", updateCartBadge);
