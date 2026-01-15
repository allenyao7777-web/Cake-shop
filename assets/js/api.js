// // ===============================
// // Mock Data（假資料）
// // ===============================

// // 商品分類
// const mockCategories = [
//   { id: 1, name: "經典蛋糕" },
//   { id: 2, name: "水果蛋糕" },
//   { id: 3, name: "巧克力蛋糕" },
//   { id: 4, name: "乳酪蛋糕" }
// ];


// ===============================
// Mock Data（假資料）
// ===============================

const mockProducts = [
  { id: 1, name: "草莓鮮奶油蛋糕", price: 380, category_id: 1,
    image: "https://images.unsplash.com/photo-1606312619070-df3c4c8a3c5a",
    description: "新鮮草莓搭配輕盈鮮奶油，甜而不膩的經典口味。" },

  { id: 2, name: "巧克力蛋糕", price: 420, category_id: 3,
    image: "https://images.unsplash.com/photo-1601972599720-b1d1e3f8c1a9",
    description: "濃郁比利時巧克力製作，口感滑順香濃。" },

  { id: 3, name: "藍莓乳酪蛋糕", price: 450, category_id: 4,
    image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af",
    description: "酸甜藍莓與濃郁乳酪完美結合。" },

  { id: 4, name: "水果塔蛋糕", price: 360, category_id: 2,
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    description: "多種新鮮水果搭配酥脆塔皮。" },

  { id: 5, name: "抹茶蛋糕", price: 390, category_id: 1,
    image: "https://images.unsplash.com/photo-1612197527762-8e8a52c57d33",
    description: "日本宇治抹茶製作，香氣濃郁。" },

  { id: 6, name: "檸檬蛋糕", price: 350, category_id: 1,
    image: "https://images.unsplash.com/photo-1589308078055-8a1d1b1b845a",
    description: "清爽檸檬香氣，酸甜適中。" },

  { id: 7, name: "焦糖蛋糕", price: 430, category_id: 3,
    image: "https://images.unsplash.com/photo-1599785209798-9e3c5c7d0724",
    description: "焦糖香氣濃郁，甜而不膩。" },

  { id: 8, name: "綜合莓果蛋糕", price: 460, category_id: 2,
    image: "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55",
    description: "多種莓果搭配輕盈奶油。" },

  { id: 9, name: "芒果慕斯蛋糕", price: 480, category_id: 2,
    image: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b",
    description: "新鮮芒果製作，口感滑順。" },

  { id: 10, name: "黑森林蛋糕", price: 520, category_id: 3,
    image: "https://images.unsplash.com/photo-1605478371319-4c1e1a42937e",
    description: "經典黑森林風味，濃郁巧克力搭配櫻桃。" },

  { id: 11, name: "香草奶油蛋糕", price: 360, category_id: 1,
    image: "https://images.unsplash.com/photo-1605478371319-4c1e1a42937e",
    description: "香草香氣濃郁，口感綿密。" },

  { id: 12, name: "榛果巧克力蛋糕", price: 550, category_id: 3,
    image: "https://images.unsplash.com/photo-1606851092830-0b7b2d4a1a17",
    description: "榛果與巧克力的完美搭配。" }
];

// ===============================
// Mock Categories（分類假資料）
// ===============================

const mockCategories = [
  { id: 1, name: "經典蛋糕", description: "最受歡迎的傳統風味蛋糕" },
  { id: 2, name: "水果蛋糕", description: "清爽水果搭配輕盈奶油" },
  { id: 3, name: "巧克力蛋糕", description: "濃郁香甜的巧克力風味" },
  { id: 4, name: "乳酪蛋糕", description: "綿密濃郁的乳酪口感" }
];

// ===============================
// 最新消息假資料
// ===============================
const mockNews = [
  {
    id: 1,
    title: "新品上市：芒果慕斯蛋糕",
    summary: "夏季限定芒果慕斯蛋糕正式登場！",
    content: "我們使用新鮮愛文芒果製作，口感滑順香甜，是夏季最受歡迎的甜點。",
    date: "2026-01-10"
  },
  {
    id: 2,
    title: "春節優惠活動開跑",
    summary: "全館蛋糕 85 折，會員再享額外 5% 回饋。",
    content: "活動期間購買任一蛋糕即可享優惠，數量有限，敬請把握。",
    date: "2026-01-05"
  }
];


// ===============================
// 會員假資料
// ===============================
const mockMember = {
  email: "test@example.com",
  password: "123456",
  name: "Allen 測試會員"
};




// ===============================
// Mock API Functions
// ===============================

async function apiGetProducts() {
  return mockProducts;
}

async function apiGetProduct(id) {
  return mockProducts.find(p => p.id == id);
}

async function apiGetProducts() {
  return mockCategories ;
}

async function apiGetProduct(id) {
  return mockCategories .find(p => p.id == id);
}


// ===============================
// API Base URL
// ===============================
const API_BASE = "https://yourserver.com/api/";


// ===============================
// Helper: GET
// ===============================
async function apiGet(url) {
  const res = await fetch(API_BASE + url);
  return await res.json();
}


// ===============================
// Helper: POST (JSON)
// ===============================
async function apiPost(url, data) {
  const res = await fetch(API_BASE + url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return await res.json();
}


// ===============================
// 1. 首頁商品
// ===============================
async function loadHomeProducts() {
  const data = await apiGet("products?limit=4");
  const list = document.getElementById("homeProducts");

  list.innerHTML = data.map(p => `
    <div class="product-card">
      <img src="${p.image}" alt="">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <a class="btn" href="cake-detail.html?id=${p.id}">查看</a>
    </div>
  `).join("");
}


// ===============================
// 2. 所有蛋糕
// ===============================
async function loadAllCakes() {
  const data = await apiGet("products");
  const list = document.getElementById("cakeList");

  list.innerHTML = data.map(p => `
    <div class="product-card">
      <img src="${p.image}" alt="">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <a class="btn" href="cake-detail.html?id=${p.id}">查看</a>
    </div>
  `).join("");
}


// ===============================
// 3. 蛋糕詳情
// ===============================
async function loadCakeDetail(id) {
  const p = await apiGet("product/" + id);
  const box = document.getElementById("cakeDetailSection");

  box.innerHTML = `
    <div class="cake-detail">
      <img src="${p.image}" class="cake-img">
      <div class="cake-info">
        <h1>${p.name}</h1>
        <p class="price">$${p.price}</p>
        <p>${p.description}</p>
        <button class="btn" onclick="addToCart(${p.id})">加入購物車</button>
      </div>
    </div>
  `;
}


// ===============================
// 4. 蛋糕分類
// ===============================
async function loadCategoriesForSelect(selectId) {
  const data = await apiGet("categories");
  const select = document.getElementById(selectId);

  data.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.id;
    opt.textContent = c.name;
    select.appendChild(opt);
  });

  select.addEventListener("change", () => {
    location.href = "category.html?id=" + select.value;
  });
}

async function loadCategoryCakes(categoryId) {
  const data = await apiGet("products?category=" + categoryId);
  const list = document.getElementById("categoryCakeList");

  document.getElementById("categoryTitle").textContent = data.length > 0
    ? data[0].category_name
    : "分類蛋糕";

  list.innerHTML = data.map(p => `
    <div class="product-card">
      <img src="${p.image}" alt="">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <a class="btn" href="cake-detail.html?id=${p.id}">查看</a>
    </div>
  `).join("");
}


// ===============================
// 5. 最新消息
// ===============================
async function loadNewsList() {
  const data = await apiGet("news");
  const list = document.getElementById("newsList");

  list.innerHTML = data.map(n => `
    <div class="news-card">
      <h3>${n.title}</h3>
      <p>${n.summary}</p>
      <a class="btn" href="news-detail.html?id=${n.id}">閱讀更多</a>
    </div>
  `).join("");
}

async function loadNewsDetail(id) {
  const n = await apiGet("news/" + id);
  const box = document.getElementById("newsDetailSection");

  box.innerHTML = `
    <h1>${n.title}</h1>
    <p class="date">${n.date}</p>
    <div class="content">${n.content}</div>
  `;
}


// ===============================
// 6. 會員登入 / 註冊
// ===============================
async function login(formData) {
  const data = Object.fromEntries(formData.entries());
  const res = await apiPost("member/login", data);

  if (res.success) {
    localStorage.setItem("token", res.token);
    alert("登入成功");
    location.href = "member.html";
  } else {
    alert(res.message);
  }
}

async function register(formData) {
  const data = Object.fromEntries(formData.entries());
  const res = await apiPost("member/register", data);

  if (res.success) {
    alert("註冊成功，請登入");
    location.href = "login.html";
  } else {
    alert(res.message);
  }
}


// ===============================
// 7. 會員中心
// ===============================
async function loadMemberInfo() {
  const token = localStorage.getItem("token");
  const box = document.getElementById("memberInfo");

  if (!token) {
    box.innerHTML = `<p>你尚未登入。</p>`;
    return;
  }

  const res = await apiGet("member/info?token=" + token);

  box.innerHTML = `
    <h2>歡迎，${res.name}</h2>
    <p>Email：${res.email}</p>
  `;
}


// ===============================
// 8. 訂單紀錄
// ===============================
async


// ===============================
// Mock API Functions
// ===============================

// 取得所有商品
async function apiGetProducts() {
  return mockProducts;
}

// 取得單一商品
async function apiGetProduct(id) {
  return mockProducts.find(p => p.id == id);
}

// 取得分類
async function apiGetCategories() {
  return mockCategories;
}

// 依分類取得商品
async function apiGetProductsByCategory(categoryId) {
  return mockProducts.filter(p => p.category_id == categoryId);
}

// 取得最新消息列表
async function apiGetNews() {
  return mockNews;
}

// 取得單一消息
async function apiGetNewsDetail(id) {
  return mockNews.find(n => n.id == id);
}

// 假登入
async function apiLogin(email, password) {
  if (email === mockMember.email && password === mockMember.password) {
    localStorage.setItem("member", JSON.stringify(mockMember));
    return { success: true };
  }
  return { success: false, message: "帳號或密碼錯誤" };
}

// 取得會員資料
async function apiGetMember() {
  return JSON.parse(localStorage.getItem("member") || "null");

}

// ===============================
// Category API Functions
// ===============================

// 取得所有分類
async function apiGetCategories() {
  return mockCategories;
}

// 取得單一分類
async function apiGetCategory(id) {
  return mockCategories.find(c => c.id == id);
}

// 依分類取得商品
async function apiGetProductsByCategory(categoryId) {
  return mockProducts.filter(p => p.category_id == categoryId);
}

// ===============================
// Render Category Buttons（分類按鈕）
// ===============================

function renderCategoryButtons(containerId) {
  const box = document.getElementById(containerId);

  box.innerHTML = mockCategories.map(c => `
    <a class="btn" href="category.html?id=${c.id}">
      ${c.name}
    </a>
  `).join("");
}