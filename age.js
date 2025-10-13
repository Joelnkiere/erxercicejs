function calculeAge(age){
    if(age>=18){
        return "Vous êtes majeur";
    }else{
        return "Vous êtes mineur";
    }
}
console.log(calculeAge(20));
console.log(calculeAge(15));