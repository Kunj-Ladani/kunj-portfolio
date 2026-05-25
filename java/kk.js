/***************************************
  1. FUNCTION WITHOUT ARGUMENT AND WITHOUT PARAMETER
***************************************/
function greet() {
    console.log("Hello! Welcome to JavaScript functions.");
}

greet();


/***************************************
  2. FUNCTION WITH ARGUMENT BUT WITHOUT PARAMETER
***************************************/
function showValue() {
    console.log("Value received:", arguments[0]);
}

showValue(10);


/***************************************
  3. FUNCTION WITHOUT ARGUMENT BUT WITH PARAMETER
***************************************/
function addInternal() {
    let a = 5;
    let b = 7;
    console.log("Sum (internal values):", a + b);
}

addInternal();

/***************************************
  4. FUNCTION WITH ARGUMENT AND WITH PARAMETER
***************************************/
function add(x, y) {
    return x + y;
}

let result = add(4, 6);
console.log("Sum (using arguments & parameters):", result);