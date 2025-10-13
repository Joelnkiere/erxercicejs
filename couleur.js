function colorVerify(couleur){
    if(couleur==='rouge'|| couleur==='bleu'){
        return true;
    }else{
        return false;

    }

}
console.log(colorVerify('rouge'));
console.log(colorVerify('bleu'));
console.log(colorVerify('vert'));