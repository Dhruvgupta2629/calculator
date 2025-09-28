const display = document.getElementById('display');
    const historyDiv = document.getElementById('history');

    let currentInput = '';

    function updateDisplay() {
      display.textContent = currentInput || '0';
    }

    function appendNumber(num) {
      currentInput += num;
      updateDisplay();
    }

    function appendOperator(op) {
      if (currentInput === '') return;
      const lastChar = currentInput.slice(-1);
      if ('+-*/'.includes(lastChar)) {
        currentInput = currentInput.slice(0, -1);
      }
      currentInput += op;
      updateDisplay();
    }

    function clearDisplay() {
      currentInput = '';
      updateDisplay();
    }

    function deleteLast() {
      currentInput = currentInput.slice(0, -1);
      updateDisplay();
    }

    function calculateResult() {
      try {
        const result = eval(currentInput);
        addToHistory(currentInput + ' = ' + result);
        currentInput = result.toString();
        updateDisplay();
      } catch (err) {
        display.textContent = 'Error';
        currentInput = '';
      }
    }

    function addToHistory(entry) {
      const div = document.createElement('div');
      div.className = 'history-entry';
      div.textContent = entry;
      historyDiv.appendChild(div);
      historyDiv.scrollTop = historyDiv.scrollHeight;
    }

    // Optional: Keyboard support
    document.addEventListener('keydown', function (event) {
      const key = event.key;
      if (!isNaN(key) || key === '.') {
        appendNumber(key);
      } else if ('+-*/'.includes(key)) {
        appendOperator(key);
      } else if (key === 'Enter') {
        event.preventDefault();
        calculateResult();
      } else if (key === 'Backspace') {
        deleteLast();
      } else if (key === 'Escape') {
        clearDisplay();
      }
    });