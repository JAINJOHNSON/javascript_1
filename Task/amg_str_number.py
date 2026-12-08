




# // Armstrong Number  



input_number = 1634
temp_number = input_number
check_number = input_number
power = 0
sum = 0

while(temp_number > 0):
    
    power+=1
    temp_number =temp_number//10

print("power =",power)
 



while(input_number > 0):
    
    digit = (input_number %10)
    
    sum=sum + (digit**power)
    input_number = input_number//10


print("sum =",sum)

if(sum == check_number ):
    print("Armstrong Number")
    


else:
    print("not")
    
