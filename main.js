import { students } from "./data.js";
import { calculateAverage, addStudent, getTopPerformers, getSummary, updateScore, printAllStudents, getAllAverages } from "./function.js";

console.log(`
    1.calculateAverage,
    2.addStudent,
    3.getTopPerformers,
    4.getSummary,
    5.updateScore,
    6.printAllStudents,
    7.getAllAverages
    8.exit
    choose your option (1-8)
    `);
while (1) {
    let x = parseInt(prompt('Enter your option : '));
    if (x === 8) {
        break;
    }
    else {
        switch (x) {
            case 1: 
                let id = parseInt(prompt('Enter id : '));
                calculateAverage(id);
                break;
            case 2:
                let name;
                let scores=[];
                while (1) {
                    name = prompt('Enter name : ');
                    console.log('Enter Scores :');

                    for (let i = 0; i < 3; i++) {
                        let x = parseInt(prompt());
                        scores.push(x);
                    }
                    if (name.length !==null && scores.length !==0){
                        break;
                    }
                }
                addStudent(name, scores);
                break;
            case 3:getTopPerformers();
                   break;
            case 4: getSummary();
                   break;
            case 5: 
                   let studentId;
                   let scoreIndex;
                   let newScore;
                   while(1){
                     studentId = parseInt(prompt('Enter Student Id :'));
                     scoreIndex = parseInt(prompt('Enter scoreIndex :'));
                     newScore = parseInt(prompt('Enter newScore : '));
                     if(studentId !== null &&  scoreIndex !==null && newScore !== null){
                        break;
                     }
                   }
                   
                   updateScore(studentId,scoreIndex,newScore);
                   break;
            case 6: printAllStudents();
                   break;
            case 7:getAllAverages();
                   break;
            default: break;
        }
    }

}