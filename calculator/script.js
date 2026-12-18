window.onload = () => {
    let a = '';
    let b = '';
    let expressionResult = '';
    let selectedOperation = null;

    const outputElement = document.getElementById("result");

    const digitButtons = document.querySelectorAll('[id ^= "btn_digit_"]');

    function onDigitButtonClicked(digit) {
        if (!selectedOperation) {
            if ((digit != '.') || (digit == '.' && !a.includes(digit))) {
                a += digit;
            }
            outputElement.innerHTML = a;
        }
        else {
            if ((digit != '.') || (digit == '.' && !b.includes(digit))) {
                b += digit;
                outputElement.innerHTML = b;
            }
        }
    }

    // Настраиваем обработчики для цифровых кнопок
    digitButtons.forEach(button => {
        button.onclick = () => {
            const digitValue = button.innerHTML;
            onDigitButtonClicked(digitValue);
        }
    });

    opButtons = document.querySelectorAll('[id ^= "btn_op_"]');

    opButtons.forEach(button => {
        button.addEventListener('click', equalOperation);
    });

    document.getElementById("btn_op_mult").onclick = () => {
        if (a === '') return;
        selectedOperation = 'x';
    }
    document.getElementById("btn_op_plus").onclick = () => {
        if (a === '') return;
        selectedOperation = '+';
    }
    document.getElementById("btn_op_minus").onclick = () => {
        if (a === '') return;
        selectedOperation = '-';
    }
    document.getElementById("btn_op_div").onclick = () => {
        if (a === '') return;
        selectedOperation = '/';
    }

    document.getElementById("btn_op_sign").onclick = () => {
        if (a === '') return;
        if (b === '') {
            a *= -1;
            outputElement.innerHTML = a;
        } else {
            b *= -1;
            outputElement.innerHTML = b;
        }
    }
    document.getElementById("btn_op_percent").onclick = () => {
        if (a === '') return;
        if (b === '') {
            a /= 100;
            outputElement.innerHTML = a;
        } else {
            b /= 100;
            outputElement.innerHTML = b;
        }
    }
    document.getElementById("btn_op_backspace").onclick = () => {
        if (a === '') return;
        if (b === '') {
            a = a.slice(0, -1);
            if (a === '') {
                outputElement.innerHTML = 0;
            } else {
                outputElement.innerHTML = a;
            }
        } else {
            b = b.slice(0, -1);
            if (b === '') {
                outputElement.innerHTML = 0;
            } else {
                outputElement.innerHTML = b;
            }
        }
    }
    document.getElementById("btn_op_square_root").onclick = () => {
        if (a === '') return;
        if (b === '') {
            a = Math.sqrt(a);
            outputElement.innerHTML = a;
        } else {
            b = Math.sqrt(b);
            outputElement.innerHTML = b;
        }
    }
    document.getElementById("btn_op_squaring").onclick = () => {
        if (a === '') return;
        if (b === '') {
            a *= a;
            outputElement.innerHTML = a;
        } else {
            b *= b;
            outputElement.innerHTML = b;
        }
    }
    document.getElementById("btn_op_factorial").onclick = () => {
        if (a === '') return;
        if (b === '') {
            a = factorial(a);
            outputElement.innerHTML = a;
        } else {
            b = factorial(b);
            outputElement.innerHTML = b;
        }

        function factorial(n) {
            return n <= 1 ? 1 : n * factorial(n - 1)
        }
    }

    document.getElementById("btn_op_clear").onclick = () => {
        a = '';
        b = '';
        selectedOperation = '';
        expressionResult = '';
        outputElement.innerHTML = 0;
    }
    
    document.getElementById("btn_digit_equal").onclick = equalOperation;


    function equalOperation() {
        if (a === '' || b === '' || !selectedOperation) return;
        
        switch(selectedOperation) {
            case 'x':
                expressionResult = (+a) * (+b);
                break;
            case '+':
                expressionResult = (+a) + (+b);
                break;
            case '-':
                expressionResult = (+a) - (+b);
                break;
            case '/':
                expressionResult = (+a) / (+b);
                break;
            default:
                break;
        }

        // Сохраняем результат и очищаем второе число
        a = expressionResult.toString();
        b = '';
        selectedOperation = null;
        
        outputElement.innerHTML = a;
    }
}