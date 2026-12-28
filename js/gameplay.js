const pieceShapes = {
    i: [
        [[0, 2], [1, 2], [2, 2], [3, 2]],
        [[2, 0], [2, 1], [2, 2], [2, 3]],
        [[0, 1], [1, 1], [2, 1], [3, 1]],
        [[1, 0], [1, 1], [1, 2], [1, 3]]
    ],

    o: [
        [[1, 1], [2, 1], [1, 2], [2, 2]]
    ],

    t: [
        [[1, 0], [0, 1], [1, 1], [2, 1]],
        [[1, 0], [1, 1], [2, 1], [1, 2]],
        [[0, 1], [1, 1], [2, 1], [1, 2]],
        [[1, 0], [0, 1], [1, 1], [1, 2]]
    ],

    s: [
        [[1, 0], [2, 0], [0, 1], [1, 1]],
        [[1, 0], [1, 1], [2, 1], [2, 2]],
        [[1, 1], [2, 1], [0, 2], [1, 2]],
        [[0, 0], [0, 1], [1, 1], [1, 2]]
    ],

    z: [
        [[0, 0], [1, 0], [1, 1], [2, 1]],
        [[2, 0], [1, 1], [2, 1], [1, 2]],
        [[0, 1], [1, 1], [1, 2], [2, 2]],
        [[1, 0], [0, 1], [1, 1], [0, 2]]
    ],

    j: [
        [[0, 0], [0, 1], [1, 1], [2, 1]],
        [[1, 0], [2, 0], [1, 1], [1, 2]],
        [[0, 1], [1, 1], [2, 1], [2, 2]],
        [[1, 0], [1, 1], [0, 2], [1, 2]]
    ],

    l: [
        [[2, 0], [0, 1], [1, 1], [2, 1]],
        [[1, 0], [1, 1], [1, 2], [2, 2]],
        [[0, 1], [1, 1], [2, 1], [0, 2]],
        [[0, 0], [1, 0], [1, 1], [1, 2]]
    ]
};

document.querySelectorAll(".piece-wrapper").forEach(wrapper => {

    const type = wrapper.dataset.piece;
    const piece = wrapper.querySelector(".piece");

    let rotation = 0;

    const renderPiece = () => {

        const cells = pieceShapes[type][rotation];

        piece.innerHTML = "";

        for (let i = 0; i < 25; i++) {

            const cell = document.createElement("span");

            const row = Math.floor(i / 5);
            const col = i % 5;

            if (cells.some(([x, y]) => x === col && y === row)) {
                cell.style.gridColumn = col + 1;
                cell.style.gridRow = row + 1;
            } else {
                cell.style.visibility = "hidden";
            }

            piece.appendChild(cell);
        }
    };

    const rotatePiece = () => {

        if (type === "o") return;

        rotation = (rotation + 1) % pieceShapes[type].length;

        renderPiece();
    };

    wrapper.addEventListener("click", rotatePiece);

    wrapper.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();
            rotatePiece();

        }

    });

    renderPiece();

});
