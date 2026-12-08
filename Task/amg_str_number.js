


// Armstrong Number  



var input_number = 1634
var temp_number = input_number
var check_number = input_number
var power = 0
var sum = 0

while(temp_number > 0){
    
    power++
    temp_number =Math.floor(temp_number/10)
}
 console.log("power =",power);
 



while(input_number > 0){
    
    let digit = (input_number %10)
    
    sum=sum + (digit**power)
    input_number = Math.floor(input_number/10)
}

console.log("sum =",sum);

if(sum == check_number ){
    console.log("Armstrong Number");
    
}

else{
    console.log("not");
    
}