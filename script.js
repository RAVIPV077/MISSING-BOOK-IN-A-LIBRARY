function createGrid() {
    let n = document.getElementById("size").value;
    let container = document.getElementById("gridContainer");

    container.innerHTML = "";
    container.className = "grid";
    container.style.gridTemplateColumns = `repeat(${n}, 60px)`;

    let colors = ["#3498db", "#e74c3c", "#27ae60", "#9b59b6", "#f39c12"];

    for (let i = 0; i < n * n; i++) {
        let input = document.createElement("input");
        input.type = "number";

        // 🎨 Random book color (3D style)
        let color = colors[Math.floor(Math.random() * colors.length)];
        input.style.background = `linear-gradient(
            to right,
            #1a252f 0%,
            #1a252f 12%,
            #2c3e50 12%,
            #2c3e50 18%,
            ${color} 18%,
            ${color} 100%
        )`;

        // 🔁 Enter → next box
        input.addEventListener("keydown", function(e) {
            if (e.key === "Enter") {
                e.preventDefault();
                let inputs = document.querySelectorAll(".grid input");
                let index = Array.from(inputs).indexOf(this);
                if (inputs[index + 1]) {
                    inputs[index + 1].focus();
                }
            }
        });

        container.appendChild(input);
    }
}

function findMissing() {
    let inputs = document.querySelectorAll(".grid input");
    let values = [];

    for (let input of inputs) {
        if (input.value === "") {
            document.getElementById("result").innerText = "❌ Fill all values!";
            return;
        }
        values.push(parseInt(input.value));
    }

    values.sort((a, b) => a - b);

    let expected = values[0];

    for (let i = 0; i < values.length; i++) {
        if (values[i] !== expected) {
            document.getElementById("result").innerText =
                "📕 Missing Book ID: " + expected;
            return;
        }
        expected++;
    }

    document.getElementById("result").innerText = "No missing ID found";
}