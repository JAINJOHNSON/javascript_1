


function factorial(num1){
    let fact = 1
    while(num1 > 0){
        fact = fact * num1
        num1 = num1 -1
    }
    console.log("factorial is :",fact);
    
}

factorial(5)