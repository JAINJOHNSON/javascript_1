





# // Squares n sum of squares



input_number = 3
sq_sum = 0
cub_sum = 0


for i in range(1,input_number):
    sq_sum = sq_sum + (i**2)
    cub_sum = cub_sum + (i**3)


print("n number square sum:",sq_sum)
print("n number cube sum :",cub_sum)