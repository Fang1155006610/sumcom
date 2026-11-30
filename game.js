let numbers = [];
let target = 0;
let selectedNumbers = [];
let selectedOperator = "";
let history = [];
let solution = [];

/* =========================================
   เริ่มเกม
========================================= */

function generatePuzzle() {

    numbers = [];
    selectedNumbers = [];
    selectedOperator = "";
    history = [];
    solution = [];

    document.getElementById("message").textContent = "";
    document.getElementById("hintBox").classList.add("hidden");

    /*
        สุ่มประเภทโจทย์

        0 - 39  = ต้องใช้ x²
        40 - 69 = ต้องใช้ √
        70 - 99 = โจทย์ทั่วไป
    */
    let type = Math.floor(Math.random() * 100);

    /*
        =====================================
        โจทย์ที่ต้องใช้ x²
        =====================================
    */
    if (type < 40) {

        let a = randomNumber(1, 5);
        let b = randomNumber(1, 5);
        let c = randomNumber(1, 5);
        let d = randomNumber(1, 5);

        let result1 = a * a;

        let op2 = randomOperator();
        let result2 = calculate(result1, b, op2);

        if (
            result2 === null ||
            !Number.isInteger(result2) ||
            result2 <= 0
        ) {
            op2 = "+";
            result2 = result1 + b;
        }

        let op3 = randomOperator();
        let result3 = calculate(result2, c, op3);

        if (
            result3 === null ||
            !Number.isInteger(result3) ||
            result3 <= 0
        ) {
            op3 = "+";
            result3 = result2 + c;
        }

        /*
            เอา d ไปใช้เพื่อทำให้โจทย์ยากขึ้น
        */
        let op4 = randomOperator();
        let finalResult = calculate(result3, d, op4);

        if (
            finalResult === null ||
            !Number.isInteger(finalResult) ||
            finalResult <= 0 ||
            finalResult > 100
        ) {
            op4 = "+";
            finalResult = result3 + d;
        }

        target = finalResult;

        numbers = [a, b, c, d];

        solution = [
            `${a}² = ${result1}`,
            `${result1} ${displayOperator(op2)} ${b} = ${result2}`,
            `${result2} ${displayOperator(op3)} ${c} = ${result3}`,
            `${result3} ${displayOperator(op4)} ${d} = ${finalResult}`
        ];

    }

    /*
        =====================================
        โจทย์ที่ต้องใช้ √
        =====================================
    */
    else if (type < 70) {

        /*
            สร้างเลขที่เป็นกำลังสองสมบูรณ์
            เช่น 4, 9, 16, 25, 36
        */
        let root = randomNumber(2, 9);

        let a = root * root;

        let b = randomNumber(1, 9);
        let c = randomNumber(1, 9);
        let d = randomNumber(1, 9);

        let result1 = root;

        let op2 = randomOperator();
        let result2 = calculate(result1, b, op2);

        if (
            result2 === null ||
            !Number.isInteger(result2) ||
            result2 <= 0
        ) {
            op2 = "+";
            result2 = result1 + b;
        }

        let op3 = randomOperator();
        let result3 = calculate(result2, c, op3);

        if (
            result3 === null ||
            !Number.isInteger(result3) ||
            result3 <= 0
        ) {
            op3 = "+";
            result3 = result2 + c;
        }

        let op4 = randomOperator();
        let finalResult = calculate(result3, d, op4);

        if (
            finalResult === null ||
            !Number.isInteger(finalResult) ||
            finalResult <= 0 ||
            finalResult > 100
        ) {
            op4 = "+";
            finalResult = result3 + d;
        }

        target = finalResult;

        numbers = [a, b, c, d];

        solution = [
            `√${a} = ${root}`,
            `${root} ${displayOperator(op2)} ${b} = ${result2}`,
            `${result2} ${displayOperator(op3)} ${c} = ${result3}`,
            `${result3} ${displayOperator(op4)} ${d} = ${finalResult}`
        ];

    }

    /*
        =====================================
        โจทย์ทั่วไป
        =====================================
    */
    else {

        let a = randomNumber(1, 9);
        let b = randomNumber(1, 9);
        let c = randomNumber(1, 9);
        let d = randomNumber(1, 9);

        let op1 = randomOperator();
        let op2 = randomOperator();
        let op3 = randomOperator();

        let result1 = calculate(a, b, op1);

        if (
            result1 === null ||
            !Number.isInteger(result1)
        ) {
            op1 = "+";
            result1 = a + b;
        }

        let result2 = calculate(result1, c, op2);

        if (
            result2 === null ||
            !Number.isInteger(result2)
        ) {
            op2 = "+";
            result2 = result1 + c;
        }

        let result3 = calculate(result2, d, op3);

        if (
            result3 === null ||
            !Number.isInteger(result3) ||
            result3 <= 0 ||
            result3 > 100
        ) {
            op3 = "+";
            result3 = result2 + d;
        }

        target = result3;

        numbers = [a, b, c, d];

        solution = [
            `${a} ${displayOperator(op1)} ${b} = ${result1}`,
            `${result1} ${displayOperator(op2)} ${c} = ${result2}`,
            `${result2} ${displayOperator(op3)} ${d} = ${result3}`
        ];
    }

    document.getElementById("target").textContent = target;

    renderNumbers();
}


/* =========================================
   สุ่มตัวเลข
========================================= */

function randomNumber(min, max) {

    return Math.floor(
        Math.random() * (max - min + 1)
    ) + min;

}


/* =========================================
   สุ่มเครื่องหมาย
========================================= */

function randomOperator() {

    const operators = [
        "+",
        "-",
        "*",
        "/"
    ];

    return operators[
        Math.floor(
            Math.random() * operators.length
        )
    ];

}


/* =========================================
   คำนวณ
========================================= */

function calculate(a, b, operator) {

    if (operator === "+") {

        return a + b;

    }


    if (operator === "-") {

        return a - b;

    }


    if (operator === "*") {

        return a * b;

    }


    if (operator === "/") {

        if (b === 0) {

            return null;

        }

        return a / b;

    }


    return null;

}


/* =========================================
   แปลงเครื่องหมาย
========================================= */

function displayOperator(operator) {

    if (operator === "*") {

        return "×";

    }


    if (operator === "/") {

        return "÷";

    }


    if (operator === "^") {

        return "²";

    }


    if (operator === "√") {

        return "√";

    }


    return operator;

}


/* =========================================
   แสดงตัวเลข
========================================= */

function renderNumbers() {

    const container =
        document.getElementById("numbers");

    container.innerHTML = "";


    numbers.forEach(function (number, index) {

        const button =
            document.createElement("button");

        button.className =
            "number-button";

        button.textContent =
            number;

        button.onclick = function () {

            selectNumber(index);

        };


        /*
            ถ้าเลขนี้ถูกเลือก
            ให้เปลี่ยนสี
        */

        if (
            selectedNumbers.includes(index)
        ) {

            button.classList.add("selected");

        }


        container.appendChild(button);

    });


    updateExpression();

}


/* =========================================
   เลือกตัวเลข
========================================= */

function selectNumber(index) {

    /*
        ยังไม่ได้เลือกเลข
    */
    if (selectedNumbers.length === 0) {

        selectedNumbers.push(index);

        updateExpression();
        renderNumbers();

        return;
    }


    /*
        เลือกเลขตัวแรกอยู่
        และยังไม่ได้เลือกเครื่องหมาย
    */
    if (
        selectedNumbers.length === 1 &&
        selectedOperator === ""
    ) {

        /*
            ถ้ากดเลขเดิมซ้ำ
            = ยกเลิกการเลือก
        */
        if (selectedNumbers[0] === index) {

            selectedNumbers = [];

            updateExpression();
            renderNumbers();

            return;
        }


        /*
            ถ้ากดเลขตัวอื่น
            = เปลี่ยนจากเลขเดิมเป็นเลขใหม่
        */

        selectedNumbers[0] = index;

        updateExpression();
        renderNumbers();

        return;
    }


    /*
        เลือกเลขแล้ว + เลือกเครื่องหมายแล้ว
        กำลังรอเลขตัวที่ 2
    */
    if (
        selectedNumbers.length === 1 &&
        selectedOperator !== "" &&
        selectedOperator !== "^" &&
        selectedOperator !== "√"
    ) {

        /*
            ถ้ากดเลขตัวแรกซ้ำ
            = ยกเลิกเลขตัวแรก
            และยกเลิกเครื่องหมายด้วย
        */
        if (
            selectedNumbers[0] === index
        ) {

            selectedNumbers = [];

            selectedOperator = "";

            updateExpression();
            renderNumbers();

            return;
        }


        /*
            ถ้ากดเลขตัวอื่น
            = ใช้เป็นเลขตัวที่ 2
        */

        selectedNumbers.push(index);

        updateExpression();
        renderNumbers();

        calculateTwoNumbers();

        return;
    }

}


/* =========================================
   เลือกเครื่องหมาย
========================================= */

function chooseOperator(operator) {


    /*
        ต้องเลือกเลขก่อน
    */

    if (
        selectedNumbers.length === 0
    ) {

        showMessage(
            "CHOOSE NUMBER",
            "error"
        );

        return;

    }


    /*
        ถ้าเป็น √
        ใช้เลขเพียงตัวเดียว
    */

    if (operator === "√") {

        selectedOperator = "√";

        updateExpression();

        calculateSingleNumber();

        return;

    }


    /*
        ถ้าเป็น x²
        ใช้เลขเพียงตัวเดียว
    */

    if (operator === "^") {

        selectedOperator = "^";

        updateExpression();

        calculateSingleNumber();

        return;

    }


    /*
        + - × ÷
        ต้องรอเลือกเลขตัวที่สอง
    */

    selectedOperator = operator;

    updateExpression();

}


/* =========================================
   คำนวณแบบเลขตัวเดียว
========================================= */

function calculateSingleNumber() {

    const index =
        selectedNumbers[0];

    const number =
        numbers[index];

    let result;


    /*
        =========================
        ยกกำลังสอง
        =========================
    */

    if (
        selectedOperator === "^"
    ) {

        result = number * number;


        /*
            เก็บประวัติก่อนเปลี่ยนค่า
        */

        saveHistory();


        numbers[index] = result;

    }


    /*
        =========================
        ถอดราก
        =========================
    */

    else if (
        selectedOperator === "√"
    ) {

        const root =
            Math.sqrt(number);


        /*
            ตรวจว่ารากเป็นจำนวนเต็มหรือไม่
        */

        if (
            !Number.isInteger(root)
        ) {

            showMessage(
                "√ FOR INTEGER ONLY",
                "error"
            );

            selectedOperator = "";

            updateExpression();

            return;

        }


        result = root;


        /*
            เก็บประวัติ
        */

        saveHistory();


        numbers[index] = result;

    }


    /*
        ล้างการเลือก
    */

    selectedNumbers = [];

    selectedOperator = "";


    /*
        แสดงตัวเลขใหม่
    */

    renderNumbers();


    showMessage(
        "",
        ""
    );


    /*
        ตรวจว่าชนะหรือยัง
    */

    checkWin();

}


/* =========================================
   คำนวณเลข 2 ตัว
========================================= */

function calculateTwoNumbers() {

    const index1 =
        selectedNumbers[0];

    const index2 =
        selectedNumbers[1];


    const number1 =
        numbers[index1];

    const number2 =
        numbers[index2];


    let result;


    /*
        บวก
    */

    if (
        selectedOperator === "+"
    ) {

        result =
            number1 + number2;

    }


    /*
        ลบ
    */

    else if (
        selectedOperator === "-"
    ) {

        result =
            number1 - number2;

    }


    /*
        คูณ
    */

    else if (
        selectedOperator === "*"
    ) {

        result =
            number1 * number2;

    }


    /*
        หาร
    */

    else if (
        selectedOperator === "/"
    ) {

        if (number2 === 0) {

            showMessage(
                "CAN'T DIVIDED BY 0",
                "error"
            );

            /*
                กลับไปให้เลือกเลขตัวที่สองใหม่
            */

            selectedNumbers = [
                index1
            ];

            return;

        }


        result =
            number1 / number2;

    }


    /*
        ตรวจผลลัพธ์
        ต้องเป็นจำนวนเต็ม
    */

    if (
        !Number.isInteger(result)
    ) {

        showMessage(
            "TARGET IS INTEGER",
            "error"
        );


        /*
            ให้เลือกเลขตัวที่สองใหม่
        */

        selectedNumbers = [
            index1
        ];

        renderNumbers();

        updateExpression();

        return;

    }


    /*
        เก็บประวัติ
    */

    saveHistory();


    /*
        สร้าง array ใหม่
        โดยเอาเลข 2 ตัวเดิมออก
    */

    const newNumbers =
        numbers.filter(
            function (_, index) {

                return (
                    index !== index1 &&
                    index !== index2
                );

            }
        );


    /*
        ใส่ผลลัพธ์กลับเข้าไป
    */

    newNumbers.push(result);


    numbers =
        newNumbers;


    /*
        ล้างการเลือก
    */

    selectedNumbers = [];

    selectedOperator = "";


    /*
        แสดงตัวเลขใหม่
    */

    renderNumbers();


    showMessage(
        "",
        ""
    );


    /*
        ตรวจว่าชนะหรือยัง
    */

    checkWin();

}


/* =========================================
   เก็บประวัติสำหรับ Undo
========================================= */

function saveHistory() {

    history.push({

        numbers: [...numbers]

    });

}


/* =========================================
   Undo
========================================= */

function undo() {

    /*
        ไม่มีอะไรให้ย้อนกลับ
    */

    if (
        history.length === 0
    ) {

        showMessage(
            "CAN'T UNDO",
            "error"
        );

        return;

    }


    /*
        เอาเฉพาะ numbers
        ไม่เอา object ทั้งก้อน
    */

    numbers =
        history.pop().numbers;


    /*
        ล้างการเลือก
    */

    selectedNumbers = [];

    selectedOperator = "";


    /*
        แสดงตัวเลขกลับมา
    */

    renderNumbers();


    showMessage(
        "",
        ""
    );

}


/* =========================================
   แสดงสิ่งที่กำลังเลือก
========================================= */

function updateExpression() {

    const expression =
        document.getElementById(
            "selectedExpression"
        );


    /*
        ยังไม่ได้เลือกเลข
    */

    if (
        selectedNumbers.length === 0
    ) {

        expression.textContent =
            "CHOOSE NUMBER";

        return;

    }


    const number =
        numbers[
            selectedNumbers[0]
        ];


    /*
        เลือกเลขแล้ว
        แต่ยังไม่ได้เลือกเครื่องหมาย
    */

    if (
        selectedOperator === ""
    ) {

        expression.textContent =
            `CHOSE: ${number}`;

        return;

    }


    /*
        x²
    */

    if (
        selectedOperator === "^"
    ) {

        expression.textContent =
            `${number}²`;

        return;

    }


    /*
        √
    */

    if (
        selectedOperator === "√"
    ) {

        expression.textContent =
            `√${number}`;

        return;

    }


    /*
        + - × ÷
        แต่ยังไม่ได้เลือกเลขตัวที่สอง
    */

    if (
        selectedNumbers.length === 1
    ) {

        expression.textContent =
            `${number} ${displayOperator(selectedOperator)} ...`;

        return;

    }


    /*
        เลือกครบ 2 ตัว
    */

    const number2 =
        numbers[
            selectedNumbers[1]
        ];


    expression.textContent =
        `${number} ${displayOperator(selectedOperator)} ${number2}`;

}


/* =========================================
   Hint
========================================= */

function showHint() {

    const hintBox =
        document.getElementById(
            "hintBox"
        );

    const hintText =
        document.getElementById(
            "hintText"
        );


    /*
        แสดงวิธีทำ
    */

    hintText.innerHTML =
        solution.join("<br>");


    hintBox.classList.remove(
        "hidden"
    );

}


/* =========================================
   แสดงข้อความ
========================================= */

function showMessage(text, type) {

    const message =
        document.getElementById(
            "message"
        );


    message.textContent =
        text;


    message.className =
        type;

}


/* =========================================
   ตรวจคำตอบ
========================================= */

function checkWin() {

    /*
        ต้องเหลือเลขเพียงตัวเดียว
    */

    if (
        numbers.length !== 1
    ) {

        return;

    }


    /*
        ตรงกับเป้าหมาย
    */

    if (
        numbers[0] === target
    ) {

        showMessage(
            "SUCCESS",
            "success"
        );

    }


    /*
        ไม่ตรงเป้าหมาย
    */

    else {

        showMessage(
            `FAILED ANSWER IS'T ${numbers[0]}`,
            "ERROR"
        );

    }

}


/* =========================================
   โจทย์ใหม่
========================================= */

function newGame() {
    generatePuzzle();
}


// เริ่มเกมอัตโนมัติเมื่อโหลดหน้าเสร็จ
window.addEventListener("load", function () {
    generatePuzzle();
});
