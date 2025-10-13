function calculeAge(age){
    if(age>=18){
        return "Majeur";
    }else{
        return "Mineur";
    }
}
console.log(calculeAge(20));
console.log(calculeAge(15));