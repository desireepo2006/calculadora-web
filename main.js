var display = document.getElementById('display');
var historyList = document.getElementById('history-list');
var currentOperation = '';

// 1. Función para cargar el historial desde el localStorage al iniciar
function loadHistory() {
    var history = localStorage.getItem('calcHistory');
    if (history) {
        var parsedHistory = JSON.parse(history);
        historyList.innerHTML = ''; 
        
        for (var i = 0; i < parsedHistory.length; i++) {
            var li = document.createElement('li');
            li.textContent = parsedHistory[i];
            historyList.appendChild(li);
        }
    }
}

// 2. Función para guardar una nueva operación en el historial
function saveToHistory(operation, result) {
    var history = localStorage.getItem('calcHistory');
    var parsedHistory = history ? JSON.parse(history) : [];
    
    var entry = operation + ' = ' + result;
    
    parsedHistory.push(entry);
    localStorage.setItem('calcHistory', JSON.stringify(parsedHistory)); 
    loadHistory();
}

// 3. Lógica de los botones
var buttons = document.querySelectorAll('.btn');

for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function(e) {
        var value = e.target.textContent;

        if (value === 'c') {
            currentOperation = '';
            display.textContent = '0';
            
        } else if (value === 'e') {
            // Elimina el último número 
            currentOperation = currentOperation.slice(0, -1);
            display.textContent = currentOperation === '' ? '0' : currentOperation;
            
        } else if (value === '=') {
            // Resolver la operación
            try {
                var expression = currentOperation.replace(/x/g, '*');
                
                // eval() calcula el string matematico automáticamente
                var result = eval(expression); 
                
                saveToHistory(currentOperation, result);
                
                currentOperation = result.toString();
                display.textContent = currentOperation;
            } catch (error) {
                display.textContent = 'Error';
                currentOperation = '';
            }
            
        } else {
            if (currentOperation === '0' && value !== '.') {
                currentOperation = value; // Para que no quede "05"
            } else {
                currentOperation += value;
            }
            display.textContent = currentOperation;
        }
    });
}

// 4. Boton para vaciar el historial y el localStorage
document.getElementById('clear-history').addEventListener('click', function() {
    localStorage.removeItem('calcHistory'); // Para borrar la memoria del navegador
    historyList.innerHTML = ''; 
});

// carga el historial que ya exista
loadHistory();