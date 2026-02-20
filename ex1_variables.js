function infoEtudiant(nom, note){
 if(note >= 10){
        return nom + ":" + note + "/20 ----> Admis";
    }
    else{
        return nom + ":" + note + "/20 ----> Ajourné";
    }
}
  //exemple 
 console.log(infosEtudiant("Hiba", 14));  