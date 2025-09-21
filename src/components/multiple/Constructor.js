// a special method inside a class in javascript 
// Runs automatically when you create a new object with new
// Used to initialize data (properties) for the object


// class Person {
//     constructor(name, age) {
//         this.name = name; 
//         this.age = age; 
//     }
// }

// const p1 = new Person("Alice", 23); 
// console.log(p1); // Alice 


//////////////


// In React class components, the constructor is used mainly for:
// initializing state 
// Binding methods 

// class Counter extends React.Component {
//     constructor(props) {
//         super(props);
//         this.state = {count: 0}; // initialize state
//     }
// }


////////////

// 2. Inheritance

// creating new classes from excesstance class the best thing is code resueability 


// class Animal {
//     constructor(name) {
//         this.name = name;
//     }
//     speak() {
//         console.log(`${this.name} makes a noise`);
//     }
// }

// class Dog extends Animal {
//     speak() {
//         console.log(`${this.name} breaks`);
//     }
// }

// const dog = new Dog("Tommy"); 
// dog.speak();


// in react 

// class CardTwo extends React.Component {
//     // CardTwo inherits from React.Component
//     // so it automatically gets props, render() method behavior etc.
// }

// This is why in React you always see:

// class MyComponent extends React.Components {...} 

// 3. Components

// A concept in React (not plain JS).
// A component is just a reusable UI piece.
// Components may (or may not) use constructors and inheritance.

// Functional component 

// function Button(Props) {
//     return <button>{props.label}</button>
// }

// Class components 

// class Button extends React.Component {
//     render() {
//         return <button>{this.props.label}</button>
//     }
// }


// 

// Putting It All Together
// Constructor = A special method in a class to set up initial data.
// Inheritance = A way for one class to use code from another class (extends).
// Component = A React concept: reusable UI block (may be built using classes or functions).

// (constructor inside class, inheritance extends React.Component, and component as a reusable block)?

// 

