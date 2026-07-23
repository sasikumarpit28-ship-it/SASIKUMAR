let students = [];

function Holiday(student) {
    students.push(student);
}

function Exam(student) {
    let newstudents = [];

    for (let i of students) {
        if (i != student) {
            newstudents.push(i);
        }
    }

    students = newstudents;
}

function notify(event) {
    console.log("Event:", event);

    for (let i of students) {
        console.log(i + ": Notified");
    }

    // console.log("----------------");
}

Holiday("A");
Holiday("B");
notify("Holiday");
Holiday("C");
Exam("B");
notify("Exam");
notify("Fest");