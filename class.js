class Cake {
    constructor(name, recipe){
        this.name = name
        this.recipe = recipe
    }

    bake(){
        console.log(`this is a ${this.name} and the recipe for it is ${this.recipe}`)
    }

}

let chocolate = new Cake("chocolate cake", "(Butter, chocolate, eggs, flour, sugar, baking powder, preservation)")
chocolate.bake();

// ENCAPSULATION
class BankAccount {
    #balance = 0;

    deposit(amount){
        this.#balance += amount
    }

    withdraw(amount){
        if(amount < this.#balance) {
            this.#balance -= amount;
            return amount + "withdrawn successfully";
        }
        else {
            console.log("Insufficient balance, your balance is" + this.#balance)
        }
    }

    getBalance() {
        return this.#balance;
    }
}

let account_owner1 = new BankAccount();
account_owner1.deposit(100000000);
account_owner1.withdraw(50000000);
// account_owner1.withdraw(80000000);
console.log(account_owner1.getBalance());

class Car {
    constructor(brand){
        this.brand = brand;
    }

    #speed = 0

    accelerate(amount){
        if(amount > 0) {
            this.#speed += amount;
            return `${this.brand} is running at ${this.#speed}mph`
        }
    }

    brake(amount){
        if(amount < 0) {
            this.#speed -= amount;

            if(this.#speed < 0){
                this.#speed = 0;
            }
        }
    }

    getSpeed(){
        return this.#speed + "mph"
    };
}

let car1 = new Car("Mercedez Benz")
car1.accelerate(80);
car1.brake(20);
console.log(car1.getSpeed())

class pet {
    constructor(name) {
        this.name = name;
    }

    speak() {
        console.log(`${this.name} makes a sound`)
    }
}

class Dog extends pet {
    speak() {
        console.log(`${this.name} barks`)
    }
}

let dog = new Dog("Ama");
console.log(dog.name)
dog.speak();


class CompanyAttendance {
    constructor(name, email, phoneNo){
        this.name = name;
        this.email = email;
        this.phoneNo = phoneNo;
    }
    login(){
        console.log(`${this.name} has logged in`)
    }
}

class Worker extends CompanyAttendance {
    constructor(name, email, phoneNo, clocked_in) {
        super(name, email, phoneNo);
        this.clocked_in = clocked_in;
    }
    thumbPrint() {
        console.log(`${this.name} has arrived`)
    }
}

class Manager extends CompanyAttendance {
    constructor (name, email, phoneNo, remark){
        super(name, email, phoneNo);
        this.remark = remark
    }

    sendEmail(){
        console.log(`${this.name}  has sent an email`)
    }
}

let worker1 = new Worker("john", "johndoe@gmail.com", "+2348934672309", true)
worker1.thumbPrint();
worker1.login();

let manager1 = new Manager("Alex", "alex111@gmail.com", "+2346794309120", true)
manager1.sendEmail()


class Jiji {
    constructor(name, price){
        this.name = name;
        this.price = price;
    }

    getDetails(){
        return `${this.name} cost $${this.price}`
    }
}

class Vehicles extends Jiji {
    constructor(name, price, brand){
        super(name, price);
        this.brand = brand;
    }

    getDetails(){
        return `${super.getDetails()} and the brand is ${this.brand}`
    }
}

let car2 = new Vehicles ("Lexus", 50000, "Es350");
console.log(car2.getDetails())

//POLYMORPHISM
class Payment {
    pay(amount){
        console.log(`Paying $${amount}`)
    }
}

class CreditCard extends Payment {
    pay (amount) {
        console.log(`paid $${amount} using credit card`)
    }
}

class BankTransfer extends Payment {
    pay(amount) {
        console.log(`paid $${amount} using bank Transfer`)
    }
}

class Pos extends Payment {
    pay(amount){
        console.log(`paid $${amount} using POS `)
    }
}

let payments = [new CreditCard(), new BankTransfer(), new Pos()]
payments.forEach(payment => payment.pay(500));

//CLASS-WORK: Write a class of Notification with method of send(). Using polymorphism, write Subclasses of email, sms, chatapp and let them have different message.

class Notification {
    send(message){
        console.log(`${message}, i am 17 years old`)
    }
}
class Email extends Notification {
    send(message){
        console.log(`${message}, i live in Lagos,Nigeria`)
    }
}
class SMS extends Notification {
    send(message){
        console.log(`${message} , Would you like to come on a date with me`)
    }
}

class Chatapp extends Notification {
    send(message){
        console.log(`${message} Welcome to chatapp`)
    }
}

let messages = [new Email(), new SMS(), new Chatapp()]
messages.forEach(message => message.send("My Name Is Thompson Elisha"));

//ABSTRACTION
class Employee {
    constructor (name){
        if(new.target === Employee) {
            throw new Error("Cannot instantiate or acess Employee cdirectly")
        }
        this.name = name;
    }
    calculateSalary(){
        throw new Error("This method 'calculateSalary() must be implemented")
    }
}

class FullTimeEmployee extends Employee {
    constructor(name, monthlySalary){
        super(name);
        this.monthlySalary = monthlySalary;
    }

    calculateSalary(){
        return this.monthlySalary;
    }
}

class PartTimeEmployee extends Employee {
    constructor(name, hourlyRate, hoursWorked){
        super(name);
        this.hourlyRate = hourlyRate;
        this.hoursWorked = hoursWorked;
    }

    calculateSalary(){
        return this.hourlyRate*this.hoursWorked;
    }
}

let fullTime = new FullTimeEmployee("Ken", 10000)
console.log(`${fullTime.name}'s salary: $${fullTime.calculateSalary()}`);

let partTime = new PartTimeEmployee("thomas", 20, 24)
console.log(`${partTime.name}'s salary: $${partTime.calculateSalary()}`)









