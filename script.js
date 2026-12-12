let count = 0;

// ===== 畫面元素 =====
const countElement = document.querySelector("#count"); // 顯示資料的地方
const buttonElement = document.querySelector("#add"); // 觸發事件的按鈕

// ===== 畫面更新：只負責「把目前的資料呈現到畫面上」 =====
const render = () => {
  countElement.textContent = count;
};

// ===== 事件處理：只負責「改變資料」，改完再請 render 更新畫面 =====
buttonElement.addEventListener("click", () => {
  count++; // 更新資料
  render(); // 更新畫面
});

// ===== 初始畫面 =====
render();
