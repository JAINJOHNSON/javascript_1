number = 1691
sum = 0


while(number != 0):
    
    digit = number %10
    print(digit)
    sum = sum + (digit**2)

    number = (number//10)

print("Sum of sq of digit in number ",sum)
