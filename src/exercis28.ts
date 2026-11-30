// 1 
class Worker {
  public name: string;

  constructor(name: string) {
    this.name = name;
  }

  work(): string {
    return `${this.name} працює.`;
  }
}

class Developer extends Worker {
  programmingLanguage: string;

  constructor(name: string, programmingLanguage: string) {
    super(name); // спершу конструктор батька
    this.programmingLanguage = programmingLanguage;
  }

  override work(): string {
    return `${this.name} пише код на ${this.programmingLanguage}.`;
  }
}

const worker = new Worker('Іван');
const developer = new Developer('Олена', 'TypeScript');
console.log(worker.work());    // Іван працює.
console.log(developer.work()); // Олена пише код на TypeScript.

// 2
class Rectangle {
  width: number;
  height: number;

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;
  }

  getArea(): number {
    return this.width * this.height;
  }
}

class Square extends Rectangle {
  constructor(side: number) {
    super(side, side);
  }

  describe(): string {
    return `Квадрат зі стороною ${this.width} має площу ${super.getArea()}`;
  }
}

const square = new Square(5);
console.log(square.describe()); // Квадрат зі стороною 5 має площу 25

// 3
class BankAccount {
  protected balance: number;

  constructor(initialBalance: number) {
    this.balance = initialBalance;
  }

  deposit(amount: number): void {
    this.balance += amount;
  }
}

class SavingsAccount extends BankAccount {
  addInterest(rate: number): void {
    this.balance += this.balance * (rate / 100);
  }

  getBalance(): number {
    return this.balance;
  }
}

const account = new SavingsAccount(1000);
account.deposit(500);
account.addInterest(10);
console.log(account.getBalance()); // 1650

// Ззовні balance недоступний: помилка компілятора
// @ts-expect-error Property 'balance' is protected
console.log(account.balance);

export {};