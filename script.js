// Utility function to check if a token is a valid variable
function isVariable(token) {
    return /^[A-Z]$/.test(token); // Variable must be a single uppercase letter (A-Z)
}

// Utility function to apply an operator to two operands
function applyOperator(a, b, operator) {
    switch (operator) {
        case "+": return a + b;
        case "-": return a - b;
        case "*": return a * b;
        case "/": return b !== 0 ? a / b : "Error: Division by zero";
        default: throw new Error("Invalid operator");
    }
}

// PostfixInterpreter class to evaluate postfix expressions
class PostfixInterpreter {
    constructor() {
        this.stack = []; // Stack to hold operands and intermediate results
        this.symbolTable = {}; // Symbol table for storing variable assignments
    }

    evaluate(expression) {
        const tokens = expression.trim().split(" ");
        this.stack = [];

        for (let token of tokens) {
            if (!isNaN(token)) {
                // Token is a number
                this.stack.push(parseFloat(token));
            } else if (isVariable(token)) {
                // Token is a variable
                if (token in this.symbolTable) {
                    this.stack.push(this.symbolTable[token]);
                } else {
                    this.stack.push(token); // Keep variable on stack if no value assigned
                }
            } else if (token === "=") {
                // Handle variable assignment
                if (this.stack.length < 2) {
                    throw new Error("Invalid assignment: Not enough operands");
                }
                const value = this.stack.pop();
                const variable = this.stack.pop();
                if (!isVariable(variable)) {
                    throw new Error("Invalid assignment: Left-hand side must be a variable");
                }
                this.symbolTable[variable] = value;
            } else if ("+-*/".includes(token)) {
                // Handle arithmetic operators
                if (this.stack.length < 2) {
                    throw new Error("Invalid expression: Not enough operands");
                }
                const b = this.stack.pop();
                const a = this.stack.pop();
                this.stack.push(applyOperator(a, b, token));
            } else {
                throw new Error(`Invalid token: ${token}`);
            }
        }

        if (this.stack.length !== 1) {
            throw new Error("Invalid expression: Stack should have exactly one result");
        }
        return this.stack[0];
    }
}

// UI interaction functions
function appendValue(value) {
    const display = document.getElementById("display");
    display.value += value + " ";
}

function clearDisplay() {
    document.getElementById("display").value = "";
    document.getElementById("result").innerText = "Result: ";
}

function evaluateExpression() {
    const display = document.getElementById("display").value;
    try {
        const interpreter = new PostfixInterpreter();
        const result = interpreter.evaluate(display);
        document.getElementById("result").innerText = `Result: ${result}`;
    } catch (error) {
        document.getElementById("result").innerText = `Error: ${error.message}`;
    }
}
