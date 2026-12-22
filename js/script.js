// 找到所有方塊
const pieces = document.querySelectorAll(".piece-wrapper");

pieces.forEach(function(wrapper) {

    const piece = wrapper.querySelector(".piece");
    const blocks = piece.querySelectorAll("span");

    // O 型方塊不需要旋轉
    if (piece.classList.contains("piece-o")) {
        return;
    }

    // 讀取原本四個小方塊的位置
    let positions = Array.from(blocks).map(function(block) {

        const style = window.getComputedStyle(block);

        return {
            row: parseInt(style.gridRowStart),
            col: parseInt(style.gridColumnStart)
        };

    });

    // 旋轉 90 度
    function rotatePiece() {

        // 找出目前方塊的範圍
        const minRow = Math.min(...positions.map(p => p.row));
        const maxRow = Math.max(...positions.map(p => p.row));
        const minCol = Math.min(...positions.map(p => p.col));
        const maxCol = Math.max(...positions.map(p => p.col));

        // 以方塊範圍中心進行順時針旋轉
        const rotated = positions.map(function(pos) {

            const row = pos.row - minRow;
            const col = pos.col - minCol;

            return {
                row: col,
                col: maxRow - minRow - row
            };

        });

        // 找出旋轉後的最小座標
        const newMinRow = Math.min(...rotated.map(p => p.row));
        const newMinCol = Math.min(...rotated.map(p => p.col));

        // 將方塊重新放回 Grid 範圍
        positions = rotated.map(function(pos) {

            return {
                row: pos.row - newMinRow + 1,
                col: pos.col - newMinCol + 1
            };

        });

        // 更新畫面
        positions.forEach(function(pos, index) {

            blocks[index].style.gridRowStart = pos.row;
            blocks[index].style.gridColumnStart = pos.col;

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
