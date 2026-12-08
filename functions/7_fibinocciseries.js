

function fibinocci(limit){

    let prev = 0;
    let cur = 1;

    let next = 0;
    console.log(prev);
    console.log(cur);
    

    for (let i=1; i <= limit; i++){
        next = prev+cur
        console.log(next)
        prev=cur
        cur=next
    }


}
fibinocci(10)