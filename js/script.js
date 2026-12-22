const pieces = document.querySelectorAll(".piece-wrapper");

// 讀取方塊初始座標
pieces.forEach(function(wrapper) {

    const piece = wrapper.querySelector(".piece");
    const blocks = Array.from(piece.querySelectorAll("span"));

    // O 型方塊不旋轉
    if (piece.classList.contains("piece-o")) return;

    let positions = blocks.map(function(block) {
        const style = getComputedStyle(block);

        return {
            row: parseInt(style.gridRowStart),
            col: parseInt(style.gridColumnStart)
        };
    });

    // 設定固定旋轉中心
    function getPivot() {

        if (piece.classList.contains("piece-i")) {
            return { row: 2.5, col: 2.5 };
        }

        if (piece.classList.contains("piece-t")) {
            return { row: 1, col: 2 };
        }

        if (piece.classList.contains("piece-j")) {
            return { row: 2, col: 2 };
        }

        if (piece.classList.contains("piece-l")) {
            return { row: 2, col: 2 };
        }

        if (piece.classList.contains("piece-s")) {
            return { row: 1.5, col: 2.5 };
        }

        if (piece.classList.contains("piece-z")) {
            return { row: 1.5, col: 2.5 };
        }

        return null;
    }

    const pivot = getPivot();

    // 順時針旋轉
    function rotatePiece() {

        positions = positions.map(function(pos) {

            const row = pos.row - pivot.row;
            const col = pos.col - pivot.col;

            return {
                row: pivot.row + col,
                col: pivot.col - row
            };

        });

        // 更新 Grid
        positions.forEach(function(pos, index) {

            blocks[index].style.gridRowStart = pos.row;
            blocks[index].style.gridColumnStart = pos.col;

        });

    }

    wrapper.addEventListener("click", rotatePiece);

    wrapper.addEventListener("keydown", function(event) {

        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            rotatePiece();
        }

    });

});
