// Sample Past Paper Data

const papers = [

    {
        id: 1,
        department: "Computer Science",
        program: "BS Computer Science",
        subject: "Operating Systems",
        code: "CS-401",
        semester: 4,
        year: 2025,
        exam: "Final"
    },

    {
        id: 2,
        department: "Computer Science",
        program: "BS Computer Science",
        subject: "Artificial Intelligence",
        code: "CS-402",
        semester: 4,
        year: 2025,
        exam: "Midterm"
    },

    {
        id: 3,
        department: "Computer Science",
        program: "BS Computer Science",
        subject: "Database Systems",
        code: "CS-301",
        semester: 3,
        year: 2024,
        exam: "Final"
    },

    {
        id: 4,
        department: "Computer Science",
        program: "BS Computer Science",
        subject: "Web Technology",
        code: "CS-405",
        semester: 4,
        year: 2025,
        exam: "Midterm"
    },

    {
        id: 5,
        department: "Computer Science",
        program: "BS Computer Science",
        subject: "Linear Algebra",
        code: "MTH-201",
        semester: 2,
        year: 2024,
        exam: "Final"
    },

    {
        id: 6,
        department: "Computer Science",
        program: "BS Computer Science",
        subject: "Programming Fundamentals",
        code: "CS-101",
        semester: 1,
        year: 2023,
        exam: "Midterm"
    }

];


// HTML Elements

const searchInput = document.getElementById("searchInput");

const searchBtn = document.getElementById("searchBtn");

const department = document.getElementById("department");

const program = document.getElementById("program");

const semester = document.getElementById("semester");

const year = document.getElementById("year");

const examType = document.getElementById("examType");

const resetBtn = document.getElementById("resetBtn");

const papersContainer = document.getElementById("papersContainer");

const resultCount = document.getElementById("resultCount");

const noResults = document.getElementById("noResults");


// Display Papers

function displayPapers(data) {

    papersContainer.innerHTML = "";

    resultCount.textContent = `${data.length} Papers Found`;

    if (data.length === 0) {

        noResults.style.display = "block";

        return;

    }

    noResults.style.display = "none";


    data.forEach(function (paper) {

        const card = document.createElement("div");

        card.className = "browse-paper-card";

        card.innerHTML = `

            <div class="paper-icon">📄</div>

            <span class="exam-badge">
                ${paper.exam.toUpperCase()} TERM
            </span>

            <h3>${paper.subject}</h3>

            <p>${paper.program}</p>

            <p>Course Code: ${paper.code}</p>

            <div class="card-details">

                <span>Semester ${paper.semester}</span>

                <span>${paper.year}</span>

            </div>

            <a href="paper-details.html?id=${paper.id}"
               class="view-btn">
                View Paper →
            </a>

        `;

        papersContainer.appendChild(card);

    });

}


// Filter and Search Function

function filterPapers() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const selectedDepartment = department.value;

    const selectedProgram = program.value;

    const selectedSemester = semester.value;

    const selectedYear = year.value;

    const selectedExam = examType.value;


    const filteredPapers = papers.filter(function (paper) {

        const matchesSearch =

            paper.subject.toLowerCase().includes(searchValue) ||

            paper.code.toLowerCase().includes(searchValue);


        const matchesDepartment =

            selectedDepartment === "" ||

            paper.department === selectedDepartment;


        const matchesProgram =

            selectedProgram === "" ||

            paper.program === selectedProgram;


        const matchesSemester =

            selectedSemester === "" ||

            paper.semester.toString() === selectedSemester;


        const matchesYear =

            selectedYear === "" ||

            paper.year.toString() === selectedYear;


        const matchesExam =

            selectedExam === "" ||

            paper.exam === selectedExam;


        return matchesSearch &&
               matchesDepartment &&
               matchesProgram &&
               matchesSemester &&
               matchesYear &&
               matchesExam;

    });


    displayPapers(filteredPapers);

}


// Search Button

searchBtn.addEventListener("click", filterPapers);


// Search while Typing

searchInput.addEventListener("input", filterPapers);


// Filter Events

department.addEventListener("change", filterPapers);

program.addEventListener("change", filterPapers);

semester.addEventListener("change", filterPapers);

year.addEventListener("change", filterPapers);

examType.addEventListener("change", filterPapers);


// Clear All Filters

resetBtn.addEventListener("click", function () {

    searchInput.value = "";

    department.value = "";

    program.value = "";

    semester.value = "";

    year.value = "";

    examType.value = "";

    filterPapers();

});


// Read Search Query from Homepage

const urlParams = new URLSearchParams(window.location.search);

const initialSearch = urlParams.get("q");

const initialDepartment = urlParams.get("department");


if (initialSearch) {

    searchInput.value = initialSearch;

}

if (initialDepartment) {

    department.value = initialDepartment;

}


// Initial Display

filterPapers();