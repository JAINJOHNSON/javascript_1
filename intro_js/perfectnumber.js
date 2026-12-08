
var number = 28
var sum =0

for (let i=1; i<number; i++){

    if (number % i ==0){
        sum = sum + i

    }
}


if (number == sum){
    console.log("Perfect Number")
}

else{
    console.log("Not")
}