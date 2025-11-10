const students = [
  "Maglin",
  "Lucia",
  "sulakshana",
  "chanakarn",
  "christy",
  "vanita",
  "hajra",
  "evelina",
  "anastasia",
  "seda",
  "afrin",
  "narges",
  "yana",
  "janki",
  "samira",
  "irmak",
  "sepideh",
];
const teachers = ["kumaran", "Lukas", "mack", "Tim"];
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}
const shuffledStudents = shuffle([...students]);
const shuffledTeachers = shuffle([...teachers]);
const HomeworkAssignments = shuffledStudents.map((student, index) => {
  const teacher = shuffledTeachers[index % shuffledTeachers.length];
  return { student, teacher };
});
console.log("HomeWork review list:");
console.log(HomeworkAssignments);
