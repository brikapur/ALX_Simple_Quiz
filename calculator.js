function add(number1, number2) {
    return number1 + number2;
}
function subtract(number1, number2) {
    return number1 - number2;
}
function multiply(number1, number2) {
    return number1 * number2;
}
function divide(number1, number2){
    if (number2 === 0) {
        return "Error: Cannot divide by zero";
    }
    return number1 / number2;
}
//helper function to get numbers safety
function getNumbers(){
    const number1 = parseFloat(document.getElementById('number1').value) || 0;
    const number2 = parseFloat(document.getElementById('number2').value) || 0;
    return {number1, number2};
}
//add
document.getElementById('add').addEventListener('click', function() {
  const {number1, number2} = getNumbers();
  document.getElementById('calcultion-result').textContent = result;  
})
document.getElementById('subtract').addEventListener('click', function() {
    const { number1, number2 } = getNumbers();
    const result = subtract(number1, number2);
    document.getElementById('calculation-result').textContent = result;
});

//  MULTIPLY
document.getElementById('multiply').addEventListener('click', function() {
    const { number1, number2 } = getNumbers();
    const result = multiply(number1, number2);
    document.getElementById('calculation-result').textContent = result;
});

//  DIVIDE
document.getElementById('divide').addEventListener('click', function() {
    const { number1, number2 } = getNumbers();
    const result = divide(number1, number2);
    document.getElementById('calculation-result').textContent = result;
});