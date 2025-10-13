function calculteNote(note){
    if(note>50){
        return "Réussi";
    }else{
        return "Echoué";
    }
}
console.log(calculteNote(70));
console.log(calculteNote(30));
console.log(calculteNote(50));