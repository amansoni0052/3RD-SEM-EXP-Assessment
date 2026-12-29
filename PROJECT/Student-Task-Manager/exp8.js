// Run once: mongosh exp8.js
const students = db.getSiblingDB('studentDB').students;

printjson(students.insertMany([
  { name: 'Aman', age: 19, course: 'CSE' },
  { name: 'Priya', age: 21, course: 'CSE-DS' },
  { name: 'Rahul', age: 22, course: 'IT' },
  { name: 'Neha', age: 20, course: 'ECE' },
  { name: 'Karan', age: 23, course: 'ME' },
]));
printjson(students.find({ age: { $gt: 20 } }, { _id: 0 }).toArray());
printjson(students.updateOne({ name: 'Aman' }, { $set: { age: 20 } }));
printjson(students.deleteOne({ name: 'Neha' }));
printjson(students.find({}, { _id: 0 }).toArray());
