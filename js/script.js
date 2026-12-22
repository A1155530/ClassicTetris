// 找到所有可以旋轉的方塊
const pieces = document.querySelectorAll(".piece-wrapper");

pieces.forEach(function(wrapper) {

    const piece = wrapper.querySelector(".piece");
    const blocks = piece.querySelectorAll("span");

    // 記錄方塊原本的位置
    let positions = Array.from(blocks).map(function(block) {

        const style = window.getComputedStyle(block);

        return {
            row: parseInt(style.gridRowStart),
            col: parseInt(style.gridColumnStart)
        };

    });

    // 設定各種方塊的旋轉中心
    function getPivot() {

        if (piece.classList.contains("piece-o")) {
            return null;
        }

        // I、S、Z：以 4x4 格線中心旋轉
        if (
            piece.classList.contains("piece-i") ||
            piece.classList.contains("piece-s") ||
            piece.classList.contains("piece-z")
        ) {
            return {
                row: 2.5,
                col: 2.5
            };
        }

        // T：中央方格位於第一列第二欄
        if (piece.classList.contains("piece-t")) {
            return {
                row: 1,
                col: 2
            };
        }

        // J、L：中央方格位於第二列第二欄
        if (
            piece.classList.contains("piece-j") ||
            piece.classList.contains("piece-l")
        ) {
            return {
                row: 2,
                col: 2
            };
        }

        return null;
    }

    // 順時針旋轉 90 度
    function rotatePiece() {

        // O 型方塊不旋轉
        if (piece.classList.contains("piece-o")) {
            return;
        }

        const pivot = getPivot();

        if (!pivot) return;

        // 計算旋轉後的位置
        positions = positions.map(function(pos) {

            const row = pos.row - pivot.row;
            const col = pos.col - pivot.col;

            return {
                row: pivot.row + col,
                col: pivot.col - row
            };

        });

        // 更新每個小方塊的位置
        positions.forEach(function(pos, index) {

            blocks[index].style.gridRow = pos.row;
            blocks[index].style.gridColumn = pos.col;

        });

    }

    // 滑鼠點擊旋轉
    wrapper.addEventListener("click", rotatePiece);

    // 鍵盤操作旋轉
    wrapper.addEventListener("keydown", function(event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();
            rotatePiece();

        }

    });

});
