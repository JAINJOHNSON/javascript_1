


var number = 1691
var largest = 0
var smallest = null

while(number != 0){
    
    let digit = number %10
    
    if ((smallest > digit) || smallest == null){
        smallest = digit
    }
    if (largest < digit){
        largest = digit
    }
    number = Math.floor(number/10)
}

console.log(largest)
console.log(smallest)