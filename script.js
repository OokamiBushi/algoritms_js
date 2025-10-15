function fibbonachi() {
    let count = Number(prompt());
    let zeroNumber = 0;
    let firstNumber = 1;
    let nextNumber;
    for (let i = 0; i < count; i++) {
        nextNumber = zeroNumber + firstNumber;
        zeroNumber = firstNumber;
        firstNumber = nextNumber;
        console.log(nextNumber);      
    }
};//числа фибоначчи

function arrayADD() {
    let arr = [];//свободный массив 
    let natNum = Number(prompt());
    for (let i = 1; i <= natNum; i++) {
        arr.push(i);
    }
    console.log(arr);//Создать массив из N чисел и заполнить его
}

function sumADD() {
    let arr = [];//свободный массив 
    let natNum = Number(prompt());
    var sum = 0;
    for (let i = 1; i <= natNum; i++) {
        arr.push(i);
    }
    for (let n = 0; n < arr.length; n++) {
        sum += arr[n];
    }
    console.log(sum);
}//Найти сумму элементов массива

function negADD() {
    let arr = [];
    let newArr = [];
    while (true) {
        let value = prompt();
        if(value === 'stop'){
            break;
        }
        arr.push(Number(value));
    }
    for (let i = 0; i < arr.length; i++) {
        if(arr[i] < 0){
            newArr.push(arr[i]);
        }
    }
    console.log(newArr.length);
}//Подсчитать количество отрицательных элементов в массиве

function num_interval() {
    let arr = [];
    let newArr = [];
    while (true) {
        let value = prompt();
        if(value === 'stop'){
            break;
        }
        arr.push(Number(value));
    }
    for (let i = 0; i < arr.length; i++) {
        if(arr[i] >= 10 && arr[i] <= 20){
            newArr.push(arr[i]);
        }
    }
    console.log(newArr.length);
}//Подсчитать количество элементов, которые больше или равны 10 и меньше или равны 20

function ave_value() {
    let arr = [];
    let sum = 0;
    while (true) {
        let value = prompt();
        if(value === 'stop'){
            break;
        }
        arr.push(Number(value));
    }
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i]/arr.length
    }
    console.log(sum);
}//Найти среднее значение элементов массива

function high_value() {
    let arr = [];
    let max;
    while (true) {
        let value = prompt();
        if(value === 'stop'){
            break;
        }
        arr.push(Number(value));
    }
    max = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if(max > arr[i]){
            break;
        }
        else{
            max = arr[i];
        }
    }
    console.log(max);
}//Найти наибольший элемент в массиве

function small_value() {
    let arr = [];
    let min;
    while (true) {
        let value = prompt();
        if(value === 'stop'){
            break;
        }
        arr.push(Number(value));
    }
    min = arr[0];
    for (let i = 0; i < arr.length; i++) {
        if(min < arr[i]){
            break;
        }
        else{
            min = arr[i];
        }
    }
    console.log(min);
}//Найти наименьший элемент в массиве

function sum_number() {
    let arr = [];
    let sum_num = [];
    while (true) {
        let value = prompt();
        if(value === 'stop'){
            break;
        }
        arr.push(Number(value));
    }
    for (let i = 0; i < arr.length-1; i++) {
        sum_num.push(arr[i]+arr[i+1]);
    }
    console.log(sum_num);
}//Найти сумму двух рядом стоящих чисел в массиве

function turn_arr() {
    let arr = [];
    let turn = [];
    while (true) {
        let value = prompt();
        if(value === 'stop'){
            break;
        }
        arr.push(Number(value));
    }
    for (let i = 0; i < arr.length; i++) {
        turn.push(arr[arr.length - 1 - i]);
    }
    console.log(turn);
}//Перевернуть массив

function palindrome_arr() {
    let arr = [];
    let turn = [];
    let tru;
    while (true) {
        let value = prompt();
        if(value === 'stop'){
            break;
        }
        arr.push(Number(value));
    }
    for (let i = 0; i < arr.length; i++) {
        turn.push(arr[arr.length - 1 - i]);
    }
    for (let i = 0; i < arr.length || i < turn.length; i++) {
        if (arr[i] === turn[i] && arr.length === turn.length) {
            tru = true;
        }
        else {
            tru = false;
        }
    }
    if(tru){
        console.log(tru)
    }
    else(
        console.log(false)
    )
}//Проверить, является ли массив палиндромом (читается одинаково слева направо и справа налево)

function sorting_arr() {
    let arr = [];
    let min;
    let sort = [];
    while (true) {
        let value = prompt();
        if(value === 'stop'){
            break;
        }
        arr.push(Number(value));
    }
    console.log(arr.sort());
}//Отсортировать массив по возрастанию
