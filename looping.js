


var year = 1000


while (year <= 2030) {

    if ((year % 100 == 0 && year % 400 == 0) || (year % 100 != 0 && year % 4 == 0)) {
        console.log(year)
    }
    year = year + 1


}




