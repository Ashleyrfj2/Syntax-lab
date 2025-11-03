//Exercise 1: Double the Values in an Array
const nums = [13, 87, 2, 89, 12, 4, 90, 63];
const itNums = nums.map((numbers)=> numbers * 2);
console.log(itNums);

//extercise 2: Deconstructing
const pizzaToppings = ['Pineapple', 'Olives', 'Anchovies'];
const [firstIngredient, secondIngredient] = pizzaToppings;

console.log(firstIngredient);
console.log(secondIngredient);

//Exercise 3: destructuring Objects
const car = {
  make: 'Audi',
  model: 'Q5',
};
const {make, model} = car;
//armake = make;
//carmodel = model;
console.log(make);
console.log(model);

//Exercise 4: spread Operator
const morePizzaToppings = ['Cheese', 'Sauce'];
const uncontroversialPizzaToppings = [...morePizzaToppings];
console.log(uncontroversialPizzaToppings);

//Exercise 5: Applying the spread operator on Objects
const anotherCar = {
  make: 'Toyota',
  model: 'RAV4',
};
const myCar = {...anotherCar}
const anotherMake= myCar.make;
const anotherModel= myCar.model;
console.log(anotherMake);
console.log(anotherModel);

//Exercise 6: Dynamic keys in Objects
const propertyName= {
    Name: 'John Doe',
    Age: 30,
    Occupation: 'Developer'
}
const userProfile={...propertyName};
const Name=userProfile.Name;
const Age=userProfile.Age;
const Occupation=userProfile.Occupation;
console.log(Name);
console.log(Age);
console.log(Occupation);
console.log(userProfile);

//Exercide 8: Default parameters
function function8(noun ='cat',adjective='orange'){ 
    
  console.log(`The ${noun} is ${adjective}.`);
}
function8();

//Exercise 9: Ternary Operator
const pizza = 'tasty';
let  pizzaGood = pizza ? 'yum' : 'yuck';
console.log(pizzaGood); 

//exercise 10: Boolean gates
//"lang is equal to localLangConfig or the default value of English."
const localLangConfig = '';
const lang = localLangConfig || 'en';
console.log(lang);

//
const savedUserTheme = null;
const theme = savedUserTheme || 'light';
console.log(theme);

//Exercise 11: Optional Chaining
const adventurer = {
  name: 'Alice',
};
let catAge = adventurer.cat?.age;
console.log(catAge);
