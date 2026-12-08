

var number = 1691
var sum = 0

while(number != 0){
    
    let digit = number %10
    // console.log(digit)
    if (digit%2==0){
        console.log(digit)
        sum = sum + digit
    }

    number = Math.floor(number/10)
}

console.log(sum)
