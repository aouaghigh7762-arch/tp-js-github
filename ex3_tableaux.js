let notes = [12, 8, 15, 10, 7];

let somme = 0;
for (let i = 0; i < notes.length; i++) {
    somme += notes[i];
}
let moyenne = somme / notes.length;
let meilleurNote =notes[0];
for (let i = 1; i < notes.length; i++) {
    if (notes[i] > meilleurNote) {
        meilleurNote = notes[i];
    }
}
let nbAdmis = 0;
for (let i = 0; i < notes.length; i++) {
    if (notes[i] >= 10) {
        nbAdmis++;
    }
}

console.log("Moyenne: ", moyenne);
console.log("Meilleure note: ", meilleurNote);
console.log("Nombre de notes >= 10: ", nbAdmis);