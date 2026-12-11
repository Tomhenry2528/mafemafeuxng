fetch("menu.json")
  .then(res => res.json())
  .then(items => {
    const box = document.getElementById("menu");
    box.innerHTML = "";
    items.forEach(item => {
      const div = document.createElement("div");
      div.className = "item";
      div.innerHTML = `<strong>${item.name}</strong> - ${item.price} บาท<br><small>${item.desc}</small>`;
      box.appendChild(div);
    });
  })
  .catch(() => {
    document.getElementById("menu").textContent = "โหลดเมนูไม่สำเร็จ";
  });
