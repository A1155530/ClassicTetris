const orientations = {

    0: [[-1, 0], [0, 0], [1, 0], [0, -1]],
    1: [[0, -1], [0, 0], [1, 0], [0, 1]],
    2: [[-1, 0], [0, 0], [1, 0], [0, 1]],
    3: [[0, -1], [-1, 0], [0, 0], [0, 1]],

    4: [[0, -1], [0, 0], [-1, 1], [0, 1]],
    5: [[-1, -1], [-1, 0], [0, 0], [1, 0]],
    6: [[0, -1], [1, -1], [0, 0], [0, 1]],
    7: [[-1, 0], [0, 0], [1, 0], [1, 1]],

    8: [[-1, 0], [0, 0], [0, 1], [1, 1]],
    9: [[1, -1], [0, 0], [1, 0], [0, 1]],

    10: [[0, 0], [1, 0], [0, 1], [1, 1]],

    11: [[0, 0], [1, 0], [-1, 1], [0, 1]],
    12: [[0, -1], [0, 0], [1, 0], [1, 1]],

    13: [[0, -1], [0, 0], [0, 1], [1, 1]],
    14: [[-1, 0], [0, 0], [1, 0], [-1, 1]],
    15: [[-1, -1], [0, -1], [0, 0], [0, 1]],
    16: [[1, -1], [-1, 0], [0, 0], [1, 0]],

    17: [[0, -2], [0, -1], [0, 0], [0, 1]],
    18: [[-2, 0], [-1, 0], [0, 0], [1, 0]]

};

const rotationMap = {

    0: 1, 1: 2, 2: 3, 3: 0,
    4: 5, 5: 6, 6: 7, 7: 4,
    8: 9, 9: 8,
    10: 10,
    11: 12, 12: 11,
    13: 14, 14: 15, 15: 16, 16: 13,
    17: 18, 18: 17

};

const initialStates = {

    "piece-i": 18,
    "piece-o": 10,
    "piece-t": 2,
    "piece-s": 11,
    "piece-z": 8,
    "piece-j": 7,
    "piece-l": 14

};

function renderPiece(piece, state) {

    const blocks = Array.from(
        piece.querySelectorAll("span")
    );

    const type = Object.keys(initialStates).find(
        name => piece.classList.contains(name)
    );

    if (!type || blocks.length !== 4) return;

    const coordinates = orientations[state];

    const pivot = {
        row: 3,
        col: 3
    };

    if (!coordinates) return;

    const positions = coordinates.map(([x, y]) => ({
        row: pivot.row + y,
        col: pivot.col + x
    }));

    const valid = positions.every(pos =>
        pos.row >= 1 &&
        pos.row <= 5 &&
        pos.col >= 1 &&
        pos.col <= 5
    );

    const uniquePositions = new Set(
        positions.map(pos => `${pos.row},${pos.col}`)
    );

    if (!valid || uniquePositions.size !== 4) return;

    positions.forEach((pos, index) => {

        blocks[index].style.gridRowStart = pos.row;
        blocks[index].style.gridColumnStart = pos.col;

    });

}

document.querySelectorAll(
    ".tetromino-card .piece-wrapper"
).forEach(wrapper => {

    const piece = wrapper.querySelector(".piece");

    if (!piece) return;

    const type = Object.keys(initialStates).find(
        name => piece.classList.contains(name)
    );

    if (!type) return;

    let currentState = initialStates[type];

    renderPiece(piece, currentState);

    function rotatePiece() {

        if (type === "piece-o") return;

        currentState = rotationMap[currentState];

        renderPiece(piece, currentState);

    }

    wrapper.addEventListener("click", rotatePiece);

    wrapper.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            rotatePiece();

        }

    });

});

console.log("Gameplay NRS rotation initialized!");
