

var number = 1691


while(number != 0){
    
    let digit = number %10
    // console.log(digit)
    if (digit%2!=0){
        console.log(digit)
    }

    number = Math.floor(number/10)
}
