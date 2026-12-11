let allItems = [];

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
    div.innerHTML = `<strong>${item.name}</strong> - ${item.price} บาท<br><small>${item.desc}</small>`;
    box.appendChild(div);
  });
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
  render(allItems.filter(item => item.name.includes(word) || item.desc.includes(word)));
});
