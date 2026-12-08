

number = 1691
sum = 0

while(number != 0):
    
    digit = number %10
    
    if (digit%2!=0):
        print(digit)
        sum = sum + digit
    

    number =(number//10)


print("sum is",sum)

