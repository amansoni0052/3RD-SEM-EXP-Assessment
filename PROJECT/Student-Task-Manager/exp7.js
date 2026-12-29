// Run: mongosh exp7.js
const studentDB = db.getSiblingDB('studentDB');
if (!studentDB.getCollectionNames().includes('students')) {
  studentDB.createCollection('students');
}
printjson(studentDB.getCollectionNames());
