/* ========================================
   CLASSIC TETRIS
   Nintendo Rotation System (Right-handed)

   Based on NES Tetris orientation data
======================================== */


/* ========================================
   1. NES ORIGINAL ORIENTATION DATA

   座標格式：
   [x, y]

   x：左右
   y：上下（正值代表往下）

   每個方向固定四個方格
======================================== */

const orientations = {

    // T 型：0 ~ 3

    0: [
        [-1, 0],
        [0, 0],
        [1, 0],
        [0, -1]
    ],

    1: [
        [0, -1],
        [0, 0],
        [1, 0],
        [0, 1]
    ],

    2: [
        [-1, 0],
        [0, 0],
        [1, 0],
        [0, 1]
    ],

    3: [
        [0, -1],
        [-1, 0],
        [0, 0],
        [0, 1]
    ],


    // J 型：4 ~ 7

    4: [
        [0, -1],
        [0, 0],
        [-1, 1],
        [0, 1]
    ],

    5: [
        [-1, -1],
        [-1, 0],
        [0, 0],
        [1, 0]
    ],

    6: [
        [0, -1],
        [1, -1],
        [0, 0],
        [0, 1]
    ],

    7: [
        [-1, 0],
        [0, 0],
        [1, 0],
        [1, 1]
    ],


    // Z 型：8 ~ 9

    8: [
        [-1, 0],
        [0, 0],
        [0, 1],
        [1, 1]
    ],

    9: [
        [1, -1],
        [0, 0],
        [1, 0],
        [0, 1]
    ],


    // O 型：10

    10: [
        [0, 0],
        [1, 0],
        [0, 1],
        [1, 1]
    ],


    // S 型：11 ~ 12

    11: [
        [0, 0],
        [1, 0],
        [-1, 1],
        [0, 1]
    ],

    12: [
        [0, -1],
        [0, 0],
        [1, 0],
        [1, 1]
    ],


    // L 型：13 ~ 16

    13: [
        [0, -1],
        [0, 0],
        [0, 1],
        [1, 1]
    ],

    14: [
        [-1, 0],
        [0, 0],
        [1, 0],
        [-1, 1]
    ],

    15: [
        [-1, -1],
        [0, -1],
        [0, 0],
        [0, 1]
    ],

    16: [
        [1, -1],
        [-1, 0],
        [0, 0],
        [1, 0]
    ],


    // I 型：17 ~ 18

    17: [
        [0, -2],
        [0, -1],
        [0, 0],
        [0, 1]
    ],

    18: [
        [-2, 0],
        [-1, 0],
        [0, 0],
        [1, 0]
    ]

};


/* ========================================
   2. ROTATION MAP

   每個數字代表一種旋轉狀態

   CW：順時針
======================================== */

const rotationMap = {

    // T
    0: 1,
    1: 2,
    2: 3,
    3: 0,

    // J
    4: 5,
    5: 6,
    6: 7,
    7: 4,

    // Z
    8: 9,
    9: 8,

    // O
    10: 10,

    // S
    11: 12,
    12: 11,

    // L
    13: 14,
    14: 15,
    15: 16,
    16: 13,

    // I
    17: 18,
    18: 17

};


/* ========================================
   3. INITIAL STATES

   設定首頁七種方塊的初始方向
======================================== */

const initialStates = {

    "piece-i": 18,
    "piece-o": 10,
    "piece-t": 2,
    "piece-s": 11,
    "piece-z": 8,
    "piece-j": 7,
    "piece-l": 14

};


/* ========================================
   4. FIXED PIVOT

   所有方塊使用固定的 Grid 中心座標

   I 型使用不同的中心位置
======================================== */

function getPivot(type) {

    if (type === "piece-i") {
        return {
            row: 3,
            col: 3
        };
    }

    return {
        row: 3,
        col: 3
    };

}


/* ========================================
   5. RENDER PIECE

   將座標轉換成 CSS Grid 位置
======================================== */

function renderPiece(piece, state) {

    const blocks = Array.from(
        piece.querySelectorAll("span")
    );

    const type = Object.keys(initialStates).find(
        name => piece.classList.contains(name)
    );

    if (!type) return;

    const coordinates = orientations[state];

    const pivot = getPivot(type);

    // 確認一定有四格
    if (!coordinates || coordinates.length !== 4) {
        console.error("Invalid Tetris orientation:", state);
        return;
    }

    // 計算新的 Grid 座標
    const positions = coordinates.map(([x, y]) => {

        return {
            row: pivot.row + y,
            col: pivot.col + x
        };

    });

    // 確認沒有超出 Grid
    const valid = positions.every(pos => {

        return (
            pos.row >= 1 &&
            pos.row <= 5 &&
            pos.col >= 1 &&
            pos.col <= 5
        );

    });

    // 確認沒有重疊
    const uniquePositions = new Set(
        positions.map(pos => `${pos.row},${pos.col}`)
    );

    if (!valid || uniquePositions.size !== 4) {

        console.error("Invalid piece position:", state);

        return;

    }

    // 更新四個方格
    positions.forEach((pos, index) => {

        blocks[index].style.gridRowStart = pos.row;
        blocks[index].style.gridColumnStart = pos.col;

    });

}


/* ========================================
   6. INITIALIZE PIECES
======================================== */

const pieces = document.querySelectorAll(".piece-wrapper");


pieces.forEach(wrapper => {

    const piece = wrapper.querySelector(".piece");

    if (!piece) return;

    // 找出方塊類型
    const type = Object.keys(initialStates).find(
        name => piece.classList.contains(name)
    );

    if (!type) return;

    // 記錄目前旋轉狀態
    let currentState = initialStates[type];

    // 初始化方塊
    renderPiece(piece, currentState);


    /* ====================================
       ROTATE FUNCTION
    ==================================== */

    function rotatePiece() {

        // O 型不旋轉
        if (type === "piece-o") {
            return;
        }

        // 取得下一個旋轉狀態
        const nextState = rotationMap[currentState];

        // 更新狀態
        currentState = nextState;

        // 更新畫面
        renderPiece(piece, currentState);

    }


    /* ====================================
       MOUSE CLICK
    ==================================== */

    wrapper.addEventListener("click", function() {

        rotatePiece();

    });


    /* ====================================
       KEYBOARD
    ==================================== */

    wrapper.addEventListener("keydown", function(event) {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();

            rotatePiece();

        }

    });

});


console.log("Classic Tetris NRS rotation initialized!");
