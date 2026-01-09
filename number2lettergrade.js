
//input
let nGrade = 63;
//processing

//select among letter grades
if(nGrade < 50){
    letterGrade = ("F");
}else if(nGrade >= 90){
    letterGrade = ("A+");
}else if(nGrade >= 80){
    letterGrade = ("B");
}else if(nGrade >= 70){
    letterGrade = ("C")
}else if(nGrade >= 60){
    letterGrade = ("D")
}else if(nGrade >= 50){
    letterGrade = ("F")
}

//output

console.log(letterGrade)
