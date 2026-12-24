import { expect, type Locator, type Page } from '@playwright/test';

let message1: string = "Hello";
message1 = "Kanha";
// message1 = 4;
console.log(message1);

let message2: string | number  = "kanha";
message2 = 27;
console.log(message2);


let age1: number  = 27;
console.log(age1);

let isActive = true;
let numbers1: number[] = [1, 2, 3, 4];
let data: any = "this could be anything";
data = 42;

function add(a: number , b: number): number
{
    return a + b;
}

console.log(add(3, 4));

let user: {name: string, age: number, location: string} = {name: "Kanha", age: 27, location: "Bhubaneswar"};
user.location = "Bengaluru";

