let allItems = [];
let cart = {}; // ชื่อเมนู -> จำนวน

function render(items) {
  const box = document.getElementById("menu");
  box.innerHTML = "";
  if (items.length === 0) {
    box.textContent = "ไม่พบเมนูที่ค้นหา";
    return;
  }
  items.forEach(item => {
    const div = document.createElement("div");
    div.className = "item";
    const img = item.img ? `<img src="${item.img}" alt="${item.name}">` : "";
    div.innerHTML = `
      ${img}
      <div class="info">
        <strong>${item.name}</strong><br>
        <small>${item.desc}</small><br>
        <span class="price">${item.price} บาท</span>
      </div>
      <button class="add" data-name="${item.name}">+ เลือก</button>`;
    box.appendChild(div);
  });
}

function renderCart() {
  const box = document.getElementById("cart");
  const names = Object.keys(cart);
  if (names.length === 0) {
    box.textContent = "ยังไม่ได้เลือกเมนู";
    return;
  }
  let total = 0;
  box.innerHTML = "";
  names.forEach(name => {
    const item = allItems.find(i => i.name === name);
    const qty = cart[name];
    total += item.price * qty;
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `
      <span>${name} x ${qty}</span>
      <span>${item.price * qty} บาท
        <button class="minus" data-name="${name}">-</button>
        <button class="plus" data-name="${name}">+</button>
      </span>`;
    box.appendChild(row);
  });
  const sum = document.createElement("div");
  sum.className = "cart-total";
  sum.textContent = `รวมทั้งหมด ${total} บาท`;
  box.appendChild(sum);
}

fetch("menu.json")
  .then(res => res.json())
  .then(items => {
    allItems = items;
    render(allItems);
  })
  .catch(() => {
    document.getElementById("menu").textContent = "โหลดเมนูไม่สำเร็จ";
  });

document.getElementById("search").addEventListener("input", e => {
  const word = e.target.value.trim();
  render(allItems.filter(i => i.name.includes(word) || i.desc.includes(word)));
});

document.addEventListener("click", e => {
  const name = e.target.dataset.name;
  if (!name) return;
  if (e.target.classList.contains("add") || e.target.classList.contains("plus")) {
    cart[name] = (cart[name] || 0) + 1;
  } else if (e.target.classList.contains("minus")) {
    cart[name] = (cart[name] || 0) - 1;
    if (cart[name] <= 0) delete cart[name];
  } else {
    return;
  }
  renderCart();
});
const LINE_ID = "@myavocado"; // เปลี่ยนเป็น Basic ID ของร้านคุณ (ต้องมี @)

document.getElementById("order").addEventListener("click", () => {
  const names = Object.keys(cart);
  if (names.length === 0) {
    alert("กรุณาเลือกเมนูก่อน");
    return;
  }
  let total = 0;
  let text = "สวัสดีครับ ขอสั่งอาหารดังนี้\n";
  names.forEach(name => {
    const item = allItems.find(i => i.name === name);
    const sum = item.price * cart[name];
    total += sum;
    text += `- ${name} x ${cart[name]} = ${sum} บาท\n`;
  });
  text += `รวมทั้งหมด ${total} บาท`;
  const url = `https://line.me/R/oaMessage/${encodeURIComponent(LINE_ID)}/?${encodeURIComponent(text)}`;
  window.open(url, "_blank");
});
