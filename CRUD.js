const express = require('express'); 
const app = express(); 
app.use(express.json()); 
let students = [     
    { id: 1, name: "Naman", course: "Aiml" },     
    { id: 2, name: "Raniksha", course: "Cse" },     
    { id: 3, name: "Shriya", course: "Ece" } 
]; 

// GET 

app.get('/students', (req, res) => {     
    res.json(students); 
}); 

// POST 

app.post('/students', (req, res) => {     
    const newStudent = {         
        id: students.length + 1,         
        name: req.body.name,         
        course: req.body.course     
    };     
    students.push(newStudent);     
    res.status(201).json(newStudent); 
}); 

// PUT 

app.put('/students/:id', (req, res) => {     
    const id = parseInt(req.params.id);     
    const student = students.find(s => s.id === id);     
    if (!student) {         
        return res.status(404).json({ message: "Student not found" });     
    }     
    student.name = req.body.name;     
    student.course = req.body.course;     
    res.json(student); 
}); 

// DELETE 
 
app.delete('/students/:id', (req, res) => {     
    const id = parseInt(req.params.id);     
    students = students.filter(s => s.id !== id);     
    res.json({ message: "Student deleted successfully", students 
    }); 
}); 

app.listen(3001, () => {     
    console.log("Server is running on http://localhost:3001/students"); 
});