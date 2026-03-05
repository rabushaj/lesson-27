// function showMessage(){
//     alert("This message is inside the function");
// }

// showMessage();

function sum(number1, number2){
    return number1 + number2;
}

console.log(sum(5,10));

//-------------------- arrow function ------------------------ 
// var arrowfunction = () => alert("hello world");
// arrowfunction();

// function dsfunction(){
//     var localvar = "Digital School";
//     alert(localvar);
// }
// dsfunction();
// alert(localvar);

function minute(number3){
    return number3*60
}

console.log(minute(10))

function toCelsius(f){
    return (5/9) * (f-32);
}

console.log("54 fahrenhait is equal to"+toCelsius(54)+"celsius")

//menyra e par
var car = {
    name:"Mercedes",
    color:'red',
    year:2020,
    kilometers:0,
    startEngine: function(){
        alert("Vrooom");
    },
    get getKilometers(){
        return this.kilometers;
    },
    set setKilometers(km){
        this.kilometers = km;
    }
};

alert(car.name);
alert(car['color']);
car.startEngine();

console.log(car.getKilometers);
car.setKilometers = 100;
console.log(car.getKilometers);

//2
var computer = new Object();
computer.name = "Lenovo";
computer.CPU = "intel core i7";
computer.RAM = "16GB";

computer.type = function(){
    return this.name + " , " + this.CPU + " , " + this.RAM;
}

delete computer.CPU;
alert(computer.CPU);

alert(computer.type());

//3
function computer(name,CPU,RAM){
    this.name=name;
    this.CPU = CPU;
    this.RAM=RAM;
}

var computer1 = new computer("MacBook Pro", "------", "--------");
var computer2 = new computer("Acer","--------","----------");
