function showSlide(slideId) {
    document.querySelectorAll(".slide").forEach(slide => {
        slide.classList.remove("active");
    });

    document.getElementById(slideId).classList.add("active");
}
let currentStep = 0;

const steps = document.querySelectorAll(".form-step");

function showStep() {
    steps.forEach((step, index) => {
        step.style.display = index === currentStep ? "block" : "none";
    });

    document.querySelector(".prev-btn").style.display =
        currentStep === 0 ? "none" : "inline-block";

    document.querySelector(".next-btn").style.display =
        currentStep === steps.length - 1 ? "none" : "inline-block";

    document.querySelector(".submit-btn").style.display =
        currentStep === steps.length - 1 ? "inline-block" : "none";

    document.getElementById("stepCounter").textContent =
        `Step ${currentStep + 1} of ${steps.length}`;

    document.getElementById("progressFill").style.width =
        `${((currentStep + 1) / steps.length) * 100}%`;
}

function nextStep() {
    const fields = steps[currentStep].querySelectorAll("input, select");

    for (const field of fields) {
        if (!field.checkValidity()) {
            field.reportValidity();
            return;
        }
    }

    if (currentStep < steps.length - 1) {
        currentStep++;
        showStep();
    }
}

function previousStep() {
    if (currentStep > 0) {
        currentStep--;
        showStep();
    }
}
   document.getElementById("careerForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const formData = Object.fromEntries(
        new FormData(event.currentTarget).entries()
    );

    fetch("/api/assessment", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        console.log("Flask Assessment:", data);
    })
    .catch(error => {
        console.error("Backend connection error:", error);
    });

    const name = document.getElementById("name").value;
    const subject = document.getElementById("subject").value;
    const interest = document.getElementById("interest").value;
const skills = document.getElementById("skills").value;
    let careers = [];

    if (interest === "Technology" || subject === "Computer Science") {
    careers = [
    {
        name: "Software Developer",
            match: 95,
            salary: "PKR 60,000 – 100,000 per month (entry-level estimate)",
            reason: "You enjoy technology and computer-related subjects.",
            education: "BS Computer Science or Software Engineering.",
            scope: "Software companies, IT firms, and remote jobs.",
            roadmap: [
                "Complete Intermediate with a focus on Mathematics and Computer Science.",
                "Choose BS Computer Science or Software Engineering.",
                "Learn programming languages such as Python, Java, or JavaScript.",
                "Build projects and gain practical experience through internships."
            ],
            preparationTips: [
    "Practice Python programming regularly.",
    "Learn HTML, CSS, and JavaScript.",
    "Solve beginner coding problems.",
    "Build small projects such as a calculator or personal website.",
    "Create a portfolio to showcase your projects."
]
        },
        {
            name: "Web Developer",
            match: 90,
            salary: "PKR 50,000–90,000 per month (entry-level estimate)",
            reason: "Your interest in technology can help you build websites and web applications.",
            education: "BS Computer Science or relevant web development courses.",
            scope: "Web agencies, software houses, and freelance projects.",
            roadmap: [
                "Learn HTML, CSS, and JavaScript.",
                "Study web development or Computer Science.",
                "Build your own websites and web applications.",
                "Create a portfolio and gain practical experience."
            ],
            preparationTips: [
    "Learn HTML, CSS, and JavaScript.",
    "Practice creating simple websites.",
    "Learn responsive web design.",
    "Explore basic website hosting.",
    "Build a portfolio of your websites."
]
        },
        {
            name: "Data Scientist",
            match: 85,
            reason: "This field combines mathematics, computing, and problem-solving.",
            education: "BS Data Science, Computer Science, or Statistics.",
            scope: "Technology companies, banks, and research organizations.",
            roadmap: [
                "Strengthen Mathematics and Statistics.",
                "Choose BS Data Science, Computer Science, or Statistics.",
                "Learn Python, data analysis, and machine learning.",
                "Work on data projects and seek internships."
            ],
            preparationTips: [
    "Strengthen Mathematics and Statistics.",
    "Learn Python programming.",
    "Practice working with spreadsheets and datasets.",
    "Explore data visualization tools.",
    "Create small data analysis projects."
]
        }
    ];
    }
    else if (interest === "Medical" || subject === "Biology") {
    careers = [
        {
            name: "Doctor",
            match: 95,
            match: 95,
            salary: "PKR 60,000–100,000 per month (estimated)",
            reason: "Your interest in biology connects with medical sciences.",
            education: "MBBS followed by required professional training.",
            scope: "Hospitals, clinics, and healthcare organizations.",
            roadmap: [
                "Complete Intermediate with Pre-Medical subjects.",
                "Prepare for and take the required medical admission test.",
                "Complete an MBBS degree from a recognized institution.",
                "Complete house job and pursue further medical training."
            ],
            preparationTips: [
    "Build a strong foundation in Biology and Chemistry.",
    "Develop good study and time-management habits.",
    "Learn about human anatomy and basic health science.",
    "Explore medical career paths and specialties.",
    "Research the admission requirements for medical colleges."
]
        },
        {
            name: "Pharmacist",
            match: 90,
            match: 95,
            salary: "PKR 45,000–75,000 per month (estimated)",
            reason: "This career focuses on medicines and healthcare.",
            education: "Doctor of Pharmacy (Pharm-D).",
            scope: "Hospitals, pharmacies, and pharmaceutical companies.",
            roadmap: [
                "Complete Intermediate with suitable science subjects.",
                "Apply for a Pharm-D degree at a recognized university.",
                "Study medicines, pharmacology, and patient care.",
                "Gain practical experience through supervised placements."
            ],
            preparationTips: [
    "Build a strong foundation in Biology and Chemistry.",
    "Learn about medicines and their uses.",
    "Develop accuracy and attention to detail.",
    "Improve communication skills.",
    "Research pharmacy degree requirements and career options."
]
        },
        {
            name: "Biotechnologist",
            match: 85,
            match: 95,
salary: "PKR 40,000–70,000 per month (estimated)",
            reason: "This field uses biology and technology to solve problems.",
            education: "BS Biotechnology.",
            scope: "Research laboratories and biotechnology organizations.",
            roadmap: [
                "Complete Intermediate with Biology and other relevant science subjects.",
                "Choose a BS Biotechnology degree.",
                "Develop laboratory and research skills.",
                "Gain experience through research projects or internships."
            ],
            preparationTips: [
    "Build a strong foundation in Biology and Chemistry.",
    "Learn the basics of genetics and microbiology.",
    "Develop careful observation and research skills.",
    "Explore how biotechnology is used in medicine and agriculture.",
    "Research BS Biotechnology degree requirements."
]
        }
    ];
}
   else if (interest === "Business" || subject === "Business") {
    careers = [
        {
            name: "Business Manager",
            match: 95,
            salary: "PKR 50,000–90,000 per month (estimated)",
            reason: "Your interests connect with planning and managing organizations.",
            education: "BBA or BS Business Administration.",
            scope: "Companies, banks, and management organizations.",
            roadmap: [
                "Complete Intermediate with relevant subjects.",
                "Choose a BBA or BS Business Administration degree.",
                "Develop leadership, communication, and management skills.",
                "Gain practical experience through projects or internships."
            ],
            preparationTips: [
    "Develop communication and leadership skills.",
    "Learn the basics of business and economics.",
    "Practice teamwork and project planning.",
    "Learn spreadsheets and basic financial skills.",
    "Explore different areas of business management."
]
        },
        {
            name: "Entrepreneur",
            match: 90,
            salary: "No fixed salary — income depends on business performance.",
            reason: "This career allows you to develop and manage your own business ideas.",
            education: "Business education can be helpful.",
            scope: "Startups and independent businesses.",
            roadmap: [
                "Complete Intermediate education.",
                "Study business, entrepreneurship, or management.",
                "Learn business planning, marketing, and budgeting.",
                "Develop a small business idea and learn from practical projects."
            ],
            preparationTips: [
    "Learn the basics of business planning and budgeting.",
    "Practice communication and problem-solving skills.",
    "Explore how small businesses operate.",
    "Learn to identify problems and think of useful solutions.",
    "Practice creating a simple business plan."
]
        },
        {
            name: "Accountant",
            match: 85,
            salary: "PKR 45,000–75,000 per month (estimated)",
            reason: "This field focuses on financial records and business calculations.",
            education: "BS Accounting and Finance or a relevant professional qualification.",
            scope: "Companies, banks, and accounting firms.",
            roadmap: [
                "Strengthen Mathematics and accounting basics.",
                "Choose BS Accounting and Finance.",
                "Learn financial reporting and accounting software.",
                "Gain experience through supervised internships."
            ],
            preparationTips: [
    "Strengthen your Mathematics skills.",
    "Learn to use spreadsheets such as Excel.",
    "Understand basic bookkeeping and financial concepts.",
    "Develop accuracy and attention to detail.",
    "Research accounting degree and certification options."
]
        }
    ];
}
   else if (interest === "Design" || subject === "Arts") {
    careers = [
        {
            name: "Graphic Designer",
            match: 95,
            salary: "PKR 40,000–65,000 per month (estimated)",
            reason: "Your interests connect with creativity and visual communication.",
            education: "BS Graphic Design or a relevant design qualification.",
            scope: "Design agencies, companies, and freelance work.",
            roadmap: [
                "Complete Intermediate education.",
                "Choose BS Graphic Design or a relevant design course.",
                "Learn design tools and visual communication skills.",
                "Create a portfolio and gain practical experience."
            ],
            preparationTips: [
    "Learn the basics of color, typography, and layout.",
    "Practice using beginner-friendly design tools like Canva.",
    "Create posters, logos, and social media designs.",
    "Study examples of effective visual design.",
    "Build a portfolio of your creative work."
]
        },
        {
            name: "UI/UX Designer",
            match: 90,
            salary: "PKR 60,000–100,000 per month (estimated)",
            reason: "This field combines creativity with technology.",
            education: "A degree or courses in UI/UX or interaction design.",
            scope: "Software companies and digital product teams.",
            roadmap: [
                "Develop basic computer and design skills.",
                "Study UI/UX or interaction design.",
                "Learn wireframing, prototyping, and user research.",
                "Create sample app and website designs for your portfolio."
            ],
            preparationTips: [
    "Learn the basics of user-friendly design.",
    "Practice creating simple app and website layouts.",
    "Explore design tools such as Figma.",
    "Study how people interact with apps and websites.",
    "Create sample designs for your portfolio."
]
        },
        {
            name: "Animator",
            match: 85,
            salary: "PKR 45,000–75,000 per month (estimated)",
            reason: "This career uses creativity to create moving visuals.",
            education: "BS Animation, Multimedia, or related studies.",
            scope: "Animation studios, media companies, and gaming.",
            roadmap: [
                "Develop drawing and visual storytelling skills.",
                "Choose BS Animation or Multimedia studies.",
                "Learn animation software and techniques.",
                "Create short animations and build a portfolio."
            ],
            preparationTips: [
    "Learn the basics of drawing and visual storytelling.",
    "Explore beginner-friendly animation software.",
    "Practice creating simple animations.",
    "Study movement, timing, and storytelling.",
    "Build a portfolio of your animation projects."
]
        }
    ];
}
   else {
    careers = [
        {
            name: "Civil Engineer",
            match: 95,
            salary: "PKR 50,000–80,000 per month (estimated)",
            reason: "This field involves designing and developing infrastructure.",
            education: "BS Civil Engineering.",
            scope: "Construction companies and engineering firms.",
            roadmap: [
                "Complete Intermediate with Pre-Engineering subjects.",
                "Choose a BS Civil Engineering degree.",
                "Learn structural design, surveying, and engineering software.",
                "Gain practical experience through projects and internships."
            ],
            preparationTips: [
    "Strengthen your Mathematics and Physics skills.",
    "Learn the basics of engineering drawing.",
    "Explore how buildings, roads, and bridges are designed.",
    "Develop problem-solving and analytical skills.",
    "Research Civil Engineering degree requirements."
]
        },
        {
            name: "Electrical Engineer",
            match: 90,
            salary: "PKR 50,000–85,000 per month (estimated)",
            reason: "This field focuses on electrical systems and technology.",
            education: "BS Electrical Engineering.",
            scope: "Power, technology, and engineering companies.",
            roadmap: [
                "Complete Intermediate with Pre-Engineering subjects.",
                "Choose a BS Electrical Engineering degree.",
                "Study circuits, electronics, and electrical systems.",
                "Build practical projects and seek internships."
            ],
            preparationTips: [
    "Strengthen your Mathematics and Physics skills.",
    "Learn the basic concepts of electricity and circuits.",
    "Explore electronics through educational simulations.",
    "Practice logical thinking and problem-solving.",
    "Research Electrical Engineering degree requirements."
]
        },
        {
            name: "Mechanical Engineer",
            match: 85,
            salary: "PKR 50,000–85,000 per month (estimated)",
            reason: "This career involves machines, design, and engineering systems.",
            education: "BS Mechanical Engineering.",
            scope: "Manufacturing and engineering industries.",
            roadmap: [
                "Strengthen Mathematics and Physics.",
                "Choose a BS Mechanical Engineering degree.",
                "Learn CAD software, mechanics, and machine design.",
                "Gain practical experience through engineering projects."
            ],
            preparationTips: [
    "Strengthen your Mathematics and Physics skills.",
    "Learn the basic concepts of mechanics and motion.",
    "Explore how machines and mechanical systems work.",
    "Develop problem-solving and analytical skills.",
    "Research Mechanical Engineering degree requirements."
]
        }
    ];
}
let resultHTML = `<h3>Hello, ${name}!</h3>`;
resultHTML += `<h4>Your Recommended Careers:</h4>`;
   const skillInsights = {
    "Communication": "You may be good at expressing ideas and working with people.",
    "Problem Solving": "You may enjoy finding solutions and handling challenges.",
    "Creativity": "You may enjoy developing new ideas and creating things.",
    "Leadership": "You may be comfortable guiding others and taking responsibility.",
    "Teamwork": "You may work well with others toward shared goals.",
    "Technical Skills": "You may enjoy working with technology and practical tasks."
};

const subjectInsights = {
    "Mathematics": "Your interest in Mathematics may support careers involving logic, calculations, and analysis.",
    "Computer Science": "Your interest in Computer Science may support careers involving programming and technology.",
    "Physics": "Your interest in Physics may support careers involving science and engineering.",
    "Biology": "Your interest in Biology may support careers involving living organisms and healthcare.",
    "Business": "Your interest in Business may support careers involving management and finance.",
    "Arts": "Your interest in Arts may support careers involving creativity and design."
};

resultHTML += `
    <div class="career-card">
        <h3>Your Strengths & Skills Analysis</h3>
        <p><strong>Selected Skill:</strong> ${skills}</p>
        <p>${skillInsights[skills] || "Your selected skill can help guide your career exploration."}</p>
        <p><strong>Favourite Subject:</strong> ${subject}</p>
        <p>${subjectInsights[subject] || "Your favourite subject can help guide your career exploration."}</p>
    </div>
`;
    careers.forEach((career, index) => {
        resultHTML += `
            <div class="career-card">
                <h3>${index + 1}. ${career.name}</h3>
                <p><strong>Career Match:</strong> ${career.match}%</p>
                <p><strong>Why it matches:</strong> ${career.reason}</p>
                <p><strong>Education:</strong> ${career.education}</p>
                <p><strong>Estimated Monthly Salary:</strong> ${career.salary || "Not available"}</p>
                <p><strong>Future Scope:</strong> ${career.scope}</p>
               <p><strong>Career Roadmap:</strong></p>
<ol>
    ${career.roadmap.map(step => `<li>${step}</li>`).join("")}
</ol>

<p><strong>Career Preparation Tips:</strong></p>
<ul>
    ${(career.preparationTips || []).map(tip => `<li>${tip}</li>`).join("")}
</ul>
            </div>
        `;
    });

    document.getElementById("careerResults").innerHTML = resultHTML;
   showSlide("resultsSlide");
});
showStep();