// Tenary  operators
     let age = 20;
     let status =  age >= 18 ? "Adult" : "Minor";
       console.log(status);



    //   DATA TYPES
    
    let name = 'john';
    const age4 = 30; 
    const isEmployed = true;
    let score3 = 95.5;
    const hobbies = ['reading', 'coding', 'hiking'];


    console.log(typeof name);
    console.log(typeof age4);
    console.log(typeof isEmployed);
    console.log(typeof score3);
    console.log(typeof hobbies);

    console.log(greet ("Faidat"));
    // FUNCTIONS
   //  ============================================================\
   function greet(name) {
      return `Hello ${name}! Welcome to javascript.`;
   }

   console.log(greet ("Faidat"));

   console.log(greet ("Faidat"));


   //  Arrow functions
   const add = (a, b) => {
      return a + b;
   }

   // Even shorter
   const multiply = (a, b) => a * b;

   console.log(add(5, 10));
   console.log(multiply(5, 10));