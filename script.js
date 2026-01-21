function hisobla(amal) {
    let a = document.getElementById("num1").value;
    let b = document.getElementById("num2").value;

    if (a === "" || b === "") {
        alert("Ikkala sonni ham kiriting!");
        return;
    }

    a = Number(a);
    b = Number(b);

    let natija;

    switch (amal) {
        case "+":
            natija = a + b;
            break;
        case "-":
            natija = a - b;
            break;
        case "*":
            natija = a * b;
            break;
        case "/":
            if (b === 0) {
                alert("0 ga bo‘lish mumkin emas!");
                return;
            }
            natija = a / b;
            break;
    }

    document.getElementById("result").innerText = natija;
}
