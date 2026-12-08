


function fibinocci_number_ornot(check_number){

    if ((check_number == 0)||(check_number==1)){
        console.log(check_number,"is in fibinocci series");
        
    }
    else{
        let prev= 0
        let cur =1
        let next = 0
        fibinocci_check = false

        while (next <= check_number){
            next = prev+cur
            if (next==check_number){
                // console.log(check_number,"is fibinocci")
                fibinocci_check = true
                break
                
            }
            prev=cur
            cur=next

        }
        
        console.log(check_number,"is fibinocci :",fibinocci_check)
            
        
    }

}

fibinocci_number_ornot(13)