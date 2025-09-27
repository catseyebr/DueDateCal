const heureTravailDebut = 9;
const heureTravailFin = 17;
export function calculate(soumDate: Date, delai: number): Date {
    
    let dateActuel = new Date(soumDate);
    let calcDate = new Date(dateActuel);
    let heuresRest = delai;

  if(dateActuel.getHours() < heureTravailDebut){
    throw new Error("Avant heure debut");
  }

  if(dateActuel.getHours() >= heureTravailFin){
    throw new Error("Après heure fin");
  }
  
  while (heuresRest > 0){
    
    if(calcDate.getHours() > heureTravailFin){
        calcDate = nouvelJour(calcDate);
    }
    
    while(weekend(calcDate)){
        calcDate = nouvelJour(calcDate);
    }
    
    calcDate.setTime(calcDate.getTime() +(1 * 60 * 60 * 1000));
    --heuresRest;

    if(calcDate.getHours() == heureTravailFin && calcDate.getMinutes() >= 0){
        calcDate = nouvelJour(calcDate);
    }
  }
  return calcDate;
}

function weekend(date: Date): boolean{
    const jour = date.getDay();
    return jour === 0 || jour ===6;
}

function nouvelJour(calcDate: Date): Date{
    calcDate.setDate(calcDate.getDate() + 1);
    calcDate.setHours(heureTravailDebut);
    return calcDate;
}