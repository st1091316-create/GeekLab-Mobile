// 送修服務條款與風險確認同意書

const 同意書蒙版背景 = document.getElementById("同意書蒙版背景");
const 開啟送修服務條款與風險確認同意書 = document.getElementById("開啟送修服務條款與風險確認同意書");
const 同意書關閉按鈕 = document.getElementById("同意書關閉按鈕");
const 同意書同意按鈕 = document.getElementById("同意書同意按鈕");

// 1. 點擊「開啟送修服務條款與風險確認同意書」時 -> 顯示蒙版
if (開啟送修服務條款與風險確認同意書) {
    開啟送修服務條款與風險確認同意書.addEventListener("click", function () {
        同意書蒙版背景.style.display = "flex";
    });
}

// 2. 點擊「同意書關閉按鈕」時 -> 隱藏蒙版
if (同意書關閉按鈕) {
    同意書關閉按鈕.addEventListener("click", function () {
        同意書蒙版背景.style.display = "none";
    });
}

// 3. 點擊「同意書同意按鈕」時 -> 內外全部打勾 ＋ 隱藏蒙版
if (同意書同意按鈕) {
    同意書同意按鈕.addEventListener("click", function () {
        document.getElementById("同意條款").checked = true; // 把外面的總勾選框也打勾！
        document.querySelectorAll(".確認方塊").forEach(function (單顆方塊) {
            單顆方塊.checked = true;
        });
        同意書蒙版背景.style.display = "none";
    });
}
