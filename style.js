document.getElementById("colorBtn").onclick = function() {
    this.style.backgroundColor = "lightblue";
};
function addNumbers() {
    var num1 = parseFloat(document.getElementById("num1").value);
    var num2 = parseFloat(document.getElementById("num2").value);
    var result = num1 + num2;
    document.getElementById("result").textContent = "Result: " + result;
}