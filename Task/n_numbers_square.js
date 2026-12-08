


// Squares n sum of squares



var input_number = 3
var sq_sum = 0
var cub_sum = 0


for(let i =0; i<=input_number; i++){
    sq_sum = sq_sum + (i**2)
    cub_sum = cub_sum + (i**3)
}

console.log("n number square sum:",sq_sum);
console.log("n number cube sum :",cub_sum);