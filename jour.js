function jourSemaine(jour){
switch(jour){
    case 1:
        return "Lundi";
    case 2:
        return "Mardi";
    case 3:
        return "Mercredi";
        default:
            return "Jour inconnu";
}
}
console.log(jourSemaine(1));
console.log(jourSemaine(2));
console.log(jourSemaine(3));
console.log(jourSemaine(4));