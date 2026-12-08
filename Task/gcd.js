



// GCD --- greatest common divisor


var input_number = 36
var gcd = null

for (let i = 2; i< 24 ; i++){
    if(input_number%i==0){
        gcd = i
    }
}

console.log(gcd);
