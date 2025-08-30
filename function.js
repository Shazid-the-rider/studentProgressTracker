import { students } from "./data.js";
let updateStudents = [...students];

//CALCULATE AVERAGE
export const calculateAverage = (studentId) => {

  let sum;
  let lengthSCore;
  let name;
  let avg;

  let find = updateStudents.filter(s => s.id === studentId);
  if (find === false) {
    console.log("No ID found");
  }
  else {
    for (let student of updateStudents) {
      if (student.id === studentId) {
        name = student.name;
        lengthSCore = student.scores.length;
        sum = student.scores.reduce((total, current) => total + current, 0);
        avg = Math.ceil(sum / lengthSCore);
      }
    }
    console.log(`${name}'s average score is ${avg}`);
  }

}
//ADD STUDENT 
export const addStudent = (name, scores) => {
  const newId = Math.max(...updateStudents.map(s => s.id)) + 1;
  const newStudent = {
    id: newId,
    name: name,
    scores: [...scores],
  }
  console.log(`${name} has been added with ID ${newId}`);
  updateStudents = [...updateStudents, newStudent];
}

//GET TOP PERFORMERS
export const getTopPerformers = () => {
  let top = updateStudents.filter(
    s => {
      let avg = s.scores.reduce((a, b) => a + b, 0) / s.scores.length;
      return avg >= 80;
    }
  )
  console.log("Top Performers (80+ average):");
  for (let x of top) {
    const average = Math.ceil(x.scores.reduce((a, b) => a + b, 0) / x.scores.length);
    console.log(`• ${x.name} - Average: ${average}`);
  }
}
//GET SUMMARY
export const getSummary = () => {
  console.log('📊 Class Summary:');
  console.log(`Total Students: ${updateStudents.length}`);
  let avg = updateStudents.map(
    s => {
      return Math.ceil(s.scores.reduce(
        (a, b) => a + b, 0
      ) / s.scores.length);
    }
  )

  let sum = avg.reduce((a, b) => a + b, 0);
  let maximum = Math.max(...avg);
  let minimum = Math.min(...avg);
  const highestStudent = updateStudents[avg.indexOf(Math.max(...avg))].name;
  const lowestStudent = students[avg.indexOf(Math.min(...avg))].name;
  console.log(`Overall Average: ${sum / avg.length}`);
  console.log(`Highest Average: ${maximum}  (${highestStudent})`);
  console.log(`Lowest Average: ${minimum}  (${lowestStudent})`)

}

//UPDATE SCORE
export const updateScore = (studentId, scoreIndex, newScore) => {
  let name;
  let previourMarks;
  let newMarks;
  for (let student of updateStudents) {
    if (student.id === studentId) {
      name = student.name;
      previourMarks = [...student.scores];
      for (let i = 0; i < student.scores.length; ++i) {
        if (i === scoreIndex) {
          student.scores[i] = newScore;
          newMarks = [...student.scores];
          console.log('Marks Updated');
          console.log(`${name}'s previous scores [${previourMarks}]`);
          console.log(`${name}'s new scores [${newMarks}]`);
          break;
        }
      }
      break;
    }
  }
}

//PRINT ALL STUDENTS
export const printAllStudents=()=>{
    for(let student of updateStudents){
      console.log(`${student.name} (ID : ${student.id}) - Scores : [${student.scores}]`);  
    }
}

//GET ALL AVERAGE
export const getAllAverages=()=>{
  let averageArray = updateStudents.map(
    s=>{
      return Math.ceil(s.scores.reduce((a,b)=>a+b,0)/s.scores.length);
    }
  )
  console.log(`Student's average : `);
  
  for (let index in updateStudents){
     console.log(`${updateStudents[index].name} - ${averageArray[index]}`);
  }
}