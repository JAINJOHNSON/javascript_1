

var age = 29

var gender = "female"

var weight = 80

var height = 170


if (gender == "male"){
    bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5
    console.log("Male BMR")
    console.log(bmr)
}

else{
    bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161
    console.log("feMale BMR")
    console.log(bmr)
}
