let school={
    principal:{
        name: "Abul",
        age: 55,
        experience: 5,
    },
    teacher:{
        name: "Kabul",
        subject: "Math",
        salary: 6000,
    },
    student:{
        name: "Rahim",
        class: 6,
        roll: 10,
    }

}

let ex_salary= school.principal.experience + school.teacher.salary;


console.log(school.student.roll);
console.log(school.teacher.subject);
console.log(ex_salary);