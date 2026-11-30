interface User {
  id: number;
  name: string;
  email: string;
  phoneNumber?: string;       
  readonly createdAt: Date | string; 
}

const myUser: User = {
  id: 1,
  name: 'Olena',
  email: 'olena@example.com',
  createdAt: new Date(),
};

// id змінювати можна
myUser.id = 2;

// createdAt змінювати не можна
// @ts-expect-error Cannot assign to 'createdAt' because it is a read-only property
myUser.createdAt = '2026-01-01';

console.log(myUser);
interface StringFilterFn {
  (array: string[], criterion: string): string[];
}

const filterLength: StringFilterFn = (array, criterion) => {
  const minLength = Number(criterion);
  return array.filter((item) => item.length > minLength);
};

const words = ['sun', 'apple', 'banana', 'kiwi', 'watermelon'];

console.log(filterLength(words, '4'));  // [ 'apple', 'banana', 'watermelon' ]
console.log(filterLength(words, '5'));  // [ 'banana', 'watermelon' ]
console.log(filterLength(words, '10')); // []

export {};
