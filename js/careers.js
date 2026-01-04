const careerData = {
    "🧪Science & Research": ["Scientist", "Astronomer", "Marine Biologist", "Physicist", "Chemist", "Biotechnologist", "Research Associate","Forensic Expert","Environmental Scientist"],
    " 💻Technology & IT": ["Software Developer", "Web Developer", "Data Scientist", "Cybersecurity Analyst", "UX/UI Designer", "AI/ML Engineer", "Game Developer", "Robotics Engineer","AR/VR Designer","Cloud Architect"],
    "👨🏼‍⚕️Medical & Healthcare": ["Doctor", "Nurse", "Pharmacist", "Radiologist", "Lab Technician", "Dentist", "Veterinarian", "Physiotherapist", "Surgeon", "Nutritionist"],
    "🧮Commerce & Business": ["Accountant", "Banking Professional", "Financial Analyst", "Business Analyst", "Chartered Accountant", "Investment Banker", "Stock Broker", "Entrepreneur","Human Resource Managaer"],
    "🧑🏼‍🎨Arts and Humanities":["Psychologist","Teacher","Historian","sociologist","Political Scientist","Economist","Anthropologist","Archeologist","social Worker","Counselor"],
    "🎨Creative and Design Careers": ["Graphic Designer", "Fashion Designer", "Interior Designer", "Fine Artist", "Animator", "Illustrator", "Art Director","UI/UX designer","VFX Artist","Photographer","Product Designer"],
    "📚Education & Teaching": ["Teacher", "College Lecturer", "Online Tutor", "Special Educator", "Academic Counselor","Subject Matter Expert (SME)"],
    "⚖️Law & Government Services": ["Lawyer", "Judge", "Public Prosecutor", "Civil Servant", "IPS Officer", "IAS Officer","Legal Advisor","Defence(Army,Navy,AirForce)","Indian Foreign Service","Police Services"],
    "📺Media & Communication": ["Journalist", "News Anchor", "Radio Jockey(RJ)", "Content Creator", "Copywriter", "Editor", "Public Relations Manager","Voice Artist"],
    "🌾Agriculture and Environmental Careers":["Agricultural Scientist","Horticulturist","Soil Scientist","Food Technologist","Agronomist","Dairy Technologist","Fisheries Expert","Forestry Officer","Ecologist","Wildlife Conservationist","Organic Farming Expert"],
    "✈️Hospitality and Travel" :["Hotel Manager","Chef","Travel Agent","Flight Attendent","Event Manager","Resort Manager","Front Office Executive","Cruise staff"]
};

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("career-container");

    for (const category in careerData) {
        const card = document.createElement("div");
        card.className = "career-card";

        const title = document.createElement("h3");
        title.textContent = category;
        card.appendChild(title);

        const list = document.createElement("ul");
        careerData[category].forEach(role => {
            const li = document.createElement("li");
            li.textContent = role;
            list.appendChild(li);
        });

        card.appendChild(list);
        container.appendChild(card);
    }
});
