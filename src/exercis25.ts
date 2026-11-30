//  Завдання 
let example1: string = 'Hello World!';
let example2: number = 42;
let example3: boolean = true;
let example4: symbol = Symbol();
let example5: bigint = 123n;

// Завдання 2
const concatTwoStrings = (a: string, b: string): string => {
  return [a, b].join(' ');
};

//  Завдання 3
const add = (a: number, b: number): number => {
  return a + b;
};
const result: number = add(1, 2);

// Завдання 4
const concatName = (first: string, last?: string) => {
  if (!last) {
    return first;
  }
  return `${first} ${last}`;
};

//  Завдання 5
type User = {
  id: string;
  name: string;
};

const modifyUser = (
  user: User[],
  id: string,
  makeChange: (user: User) => User,
): User[] => {
  return user.map((u) => {
    if (u.id === id) {
      return makeChange(u);
    }
    return u;
  });
};

const users: User[] = [
  { id: '1', name: 'John' },
  { id: '2', name: 'Jane' },
];

const updated = modifyUser(users, '1', (user) => {
  return { ...user, name: 'Waqas' };
});

modifyUser(
  users,
  '1',
  // @ts-expect-error: name має бути string, а не number
  (user) => {
    return { ...user, name: 123 };
  },
);

console.log(example1, example2, example3, example4, example5);
console.log(concatTwoStrings('Hello', 'World'));
console.log(result);
console.log(concatName('John', 'Doe'), concatName('John'));
console.log(updated);