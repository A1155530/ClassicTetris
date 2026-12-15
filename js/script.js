// 找到所有可以旋轉的方塊
const pieces = document.querySelectorAll(".piece-wrapper");

// 逐一設定點擊事件
pieces.forEach(function(wrapper) {

    // 找到裡面的方塊
    const piece = wrapper.querySelector(".piece");

    // 初始旋轉角度
    let angle = 0;

    // 旋轉函式
    function rotatePiece() {

        // 每次增加 90 度
        angle += 90;

        // 設定旋轉角度
        piece.style.transform = `rotate(${angle}deg)`;
    }

    // 滑鼠點擊
    wrapper.addEventListener("click", rotatePiece);

    // 鍵盤 Enter 或 Space 也可以旋轉
    wrapper.addEventListener("keydown", function(event) {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            rotatePiece();
        }

    });

});