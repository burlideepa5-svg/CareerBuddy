document.addEventListener("DOMContentLoaded", () => {
  const selectedField = localStorage.getItem("selectedField");

  const resultData = {
    Tech: {
      description: "You're inclined towards technology! This field is all about problem-solving, innovation, and building the future.",
      careers: ["Software Developer", "UI/UX Designer", "Data Analyst", "Cybersecurity Expert"],
      skills: ["Problem Solving", "Programming", "UI/UX Design", "Data Interpretation"],
      salary: "₹5L – ₹30L per year (based on role & experience)",
      resources: [
        { name: "Coursera – Tech Courses", url: "https://www.coursera.org/browse/computer-science" },
        { name: "freeCodeCamp", url: "https://www.freecodecamp.org/" },
        { name: "Google UX Design", url: "https://www.coursera.org/professional-certificates/google-ux-design" }
      ]
    },
    Arts: {
      description: "You’re creatively inclined! The Arts field lets you express ideas through design, media, and communication.",
      careers: ["Graphic Designer", "Illustrator", "Psychologist", "Content Creator"],
      skills: ["Creativity", "Visual Thinking", "Communication", "Empathy"],
      salary: "₹3L – ₹15L per year (varies by domain and niche)",
      resources: [
        { name: "Domestika – Creative Courses", url: "https://www.domestika.org/en" },
        { name: "Canva Design School", url: "https://www.canva.com/learn/design-school/" },
        { name: "NPTEL Psychology", url: "https://nptel.ac.in/courses/109/104/109104096/" }
      ]
    },
    Commerce: {
      description: "You’re business-minded! Commerce careers involve managing money, markets, and entrepreneurship.",
      careers: ["Chartered Accountant", "Financial Analyst", "Marketing Manager", "Business Consultant"],
      skills: ["Analytical Thinking", "Numbers & Finance", "Strategic Planning", "Communication"],
      salary: "₹4L – ₹25L per year (depending on expertise)",
      resources: [
        { name: "Investopedia", url: "https://www.investopedia.com/" },
        { name: "Google Digital Garage", url: "https://learndigital.withgoogle.com/digitalgarage" },
        { name: "Coursera – Finance Courses", url: "https://www.coursera.org/browse/business/finance" }
      ]
    }
    // Add more fields here like Science, Design, etc.
  };

  if (!selectedField || !resultData[selectedField]) {
    document.getElementById("fieldName").textContent = "No result found 😢";
    document.getElementById("fieldDescription").textContent = "Please complete the quiz first.";
    return;
  }

  const field = resultData[selectedField];

  // Set field name and description
  document.getElementById("fieldName").textContent = `🎯 ${selectedField} Field`;
  document.getElementById("fieldDescription").textContent = field.description;

  // Populate careers
  const careerList = document.getElementById("careerList");
  field.careers.forEach((career) => {
    const li = document.createElement("li");
    li.textContent = career;
    careerList.appendChild(li);
  });

  // Populate skills
  const skillsList = document.getElementById("skillsList");
  field.skills.forEach((skill) => {
    const li = document.createElement("li");
    li.textContent = skill;
    skillsList.appendChild(li);
  });

  // Set salary
  document.getElementById("salaryRange").textContent = field.salary;

  // Populate resources
  const resourcesList = document.getElementById("resourcesList");
  field.resources.forEach((resource) => {
    const li = document.createElement("li");
    const a = document.createElement("a");
    a.href = resource.url;
    a.textContent = resource.name;
    a.target = "_blank";
    li.appendChild(a);
    resourcesList.appendChild(li);
  });
});