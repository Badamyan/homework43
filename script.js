// Առաջադրանք
// Հայտարարել փոխադրամիջոց անունով class։ Constructor-ի մեջ պահել անիվներ և մաքսիմալ արագություն արգումենտները։ 
// class-ը վերագրել որևէ  փոփոխականի  և փոխանցել 3 և 20 թվերը։Տպել արդյունքը։

// class Transport {
//     constructor (w, s) {
//         this.wheels = w;
//         this.maxSp = s;
//     }
// }
// let bike = new Transport(3, 20);
// console.log("Wheels" + bike.wheels);
// console.log("Max Speed" + bike.maxSp);

// Առաջադրանք
// Հայտարարել մեքենա անունով class։Ավելացնել կոնստրուկտոր, որը վերցնում է մակնիշը, մոդելը, տարին և գույնը:
// Ավելացնել setColor անունով մեթոդ,որը վերցնում է մեկ պարամետր՝գույն և վերափոխում է մեքենայի գույնը:class-ը վերագրել որևէ  փոփոխականի  և փոխանցել համապատասխան արժեքները։ Տպել արդյունքը։ Այնուհետև setColor մեթոդով փոխել մեքենայի գույնը և կրկին տպել արդյունքը։

// class Car {
//     constructor(mak, mod, tari, guyn) {
//         this.maknish = mak;
//         this.model = mod;
//         this.tari = tari;
//         this.guyn = guyn;
//     }
//     steColor(newColor) {
//         this.guyn = newColor;
//     }
// }
// let car = new Car("BMW", "M5", 1985, "black");
// car.steColor("Red");
// console.log(car);


// Առաջադրանք
// Ունենալ 2class:Առաջինի մեջ որպես constructor պահել 2 արգումենտ և ունենալ ֆունկցիա ,որը կհաշվի այդ արգումենտների գումարը։
// 2-րդ class-ը պետք է ունենա constructor 3 արգումենտով որից 2-ը պետք է ժառանգվի առաջին class-ից և պետք է ունենա ֆունկցիա որ կհաշվի տվյալ 3 թվերի գումարը։

// class First {
//     constructor(a, b) {
//         this.a = a;
//         this.b = b;
//     }
//     sum(a, b) {
//         return this.a + this.b;
//     }
// }

// class Second extends First {
//     constructor(a, b, c) {
//         super(a, b);
//         this.c = c;
//     }
//     SumOf3(a, b, c) {
//         return this.a + this.b + this.c;
//     } 
// }
// let two = new First(5, 19);
// console.log("Sum is " + two.sum());

// let three = new Second(5, 19, 20);
// console.log("answer is " + three.SumOf3());

