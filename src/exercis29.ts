// 1
function wrapInArray<T>(value: T): T[] {
  return [value];
}

const numArr = wrapInArray(42);        // number[]
const strArr = wrapInArray('hello');   // string[]
console.log(numArr, strArr);           // [ 42 ] [ 'hello' ]

// логічна ф
const wrapArrow = <T>(value: T): T[] => [value];
console.log(wrapArrow(true));          // [ true ]

// 2
interface HasLength {
  length: number;
}

function getLength<T extends HasLength>(arg: T): number {
  return arg.length;
}

console.log(getLength([1, 2, 3]));              // 3
console.log(getLength('TypeScript'));           // 10
console.log(getLength({ length: 7, id: 1 }));   // 7
// @ts-expect-error У number немає властивості length
getLength(123);

// 3
function first<T>(coll: Array<T>): T | null {
  return coll[0] ?? null;
}

console.log(first([]));                         // null
console.log(first([3, 2]));                     // 3
console.log(first(['code-basics', 'hexlet']));  // code-basics

// 4 
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { id: 1, name: 'Олена' };
console.log(getProperty(user, 'name')); // Олена
console.log(getProperty(user, 'id'));   // 1
// @ts-expect-error 'age' не існує в user
getProperty(user, 'age');

export {};