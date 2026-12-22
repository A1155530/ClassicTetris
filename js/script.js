// 找到所有可以旋轉的方塊
const pieces = document.querySelectorAll(".piece-wrapper");

// 逐一設定旋轉功能
pieces.forEach(function(wrapper) {

    // 找到方塊本體與四個小方塊
    const piece = wrapper.querySelector(".piece");
    const blocks = piece.querySelectorAll("span");

    // 記錄每個小方塊原本的位置
    let positions = Array.from(blocks).map(function(block) {

        const style = window.getComputedStyle(block);

        return {
            row: parseInt(style.gridRowStart),
            col: parseInt(style.gridColumnStart)
        };

    });

    // 旋轉 90 度
    function rotatePiece() {

        // O 型方塊旋轉後外觀不變
        if (piece.classList.contains("piece-o")) {
            return;
        }

        // 計算每個小方塊旋轉後的位置
        positions = positions.map(function(pos) {

            return {
                row: pos.col,
                col: 5 - pos.row
            };

        });

        // 更新 Grid 位置
        positions.forEach(function(pos, index) {

            blocks[index].style.gridRow = pos.row;
            blocks[index].style.gridColumn = pos.col;

        });

    }

    // 滑鼠點擊
    wrapper.addEventListener("click", rotatePiece);

    // 鍵盤 Enter 或 Space
    wrapper.addEventListener("keydown", function(event) {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            rotatePiece();
        }

    });

});
