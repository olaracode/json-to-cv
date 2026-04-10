const CV_FILE = "./demo-cv.json";

const translations = {
  en: {
    education: "Education",
    experience: "Experience",
    activities: "Activities & Leadership",
    skills: "Skills & Interests",
    languages: "Languages",
    technologies: "Technologies",
    interests: "Interests",
  },
  es: {
    education: "Educación",
    experience: "Experiencia Profesional",
    activities: "Actividades y Liderazgo",
    skills: "Habilidades e Intereses",
    languages: "Idiomas",
    technologies: "Tecnologías",
    interests: "Intereses",
  },
};

async function loadCV() {
  try {
    const response = await fetch(CV_FILE);
    if (!response.ok) {
      throw new Error(`Failed to load cv.json: ${response.statusText}`);
    }
    const data = await response.json();
    renderCV(data);
  } catch (error) {
    document.getElementById("cv-container").innerHTML = `
            <div class="error" style="color: red; text-align: center; margin-top: 50px;">
                <h2>Error loading CV data</h2>
                <p>${error.message}</p>
                <p>Ensure you are running this through a local server or that cv.json exists.</p>
            </div>
        `;
  }
}

function renderCV(data) {
  const lang = data.language || "en";
  const t = translations[lang] || translations.en;

  const container = document.getElementById("cv-container");
  container.innerHTML = ""; // Clear loading state

  // Header
  const header = document.createElement("header");
  header.innerHTML = `
        <h1>${data.header.name}</h1>
        <div class="contact-info">
            <span>${data.header.address}</span>
            <span>${data.header.phone}</span>
            <span>${data.header.email}</span>
            ${data.header.linkedin ? `<span>${data.header.linkedin}</span>` : ""}
            ${data.header.website ? `<span>${data.header.website}</span>` : ""}
        </div>
    `;
  container.appendChild(header);

  // Education
  if (data.education && data.education.length > 0) {
    const eduSection = createSection(t.education);
    data.education.forEach((edu) => {
      const entry = document.createElement("div");
      entry.className = "entry";
      entry.innerHTML = `
                <div class="entry-header">
                    <span>${edu.institution}</span>
                    <span class="location">${edu.location}</span>
                </div>
                <div class="entry-subheader">
                    <span>${edu.degree}</span>
                    <span class="date">${edu.date}</span>
                </div>
                <ul>
                    ${edu.details.map((detail) => `<li>${detail}</li>`).join("")}
                </ul>
            `;
      eduSection.appendChild(entry);
    });
    container.appendChild(eduSection);
  }

  // Experience
  if (data.experience && data.experience.length > 0) {
    const expSection = createSection(t.experience);
    data.experience.forEach((exp) => {
      const entry = document.createElement("div");
      entry.className = "entry";
      entry.innerHTML = `
                <div class="entry-header">
                    <span>${exp.company}</span>
                    <span class="location">${exp.location}</span>
                </div>
                <div class="entry-subheader">
                    <span>${exp.title}</span>
                    <span class="date">${exp.date}</span>
                </div>
                <ul>
                    ${exp.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
                </ul>
            `;
      expSection.appendChild(entry);
    });
    container.appendChild(expSection);
  }

  // Activities
  if (data.activities && data.activities.length > 0) {
    const actSection = createSection(t.activities);
    data.activities.forEach((act) => {
      const entry = document.createElement("div");
      entry.className = "entry";
      entry.innerHTML = `
                <div class="entry-header">
                    <span>${act.organization}</span>
                </div>
                <div class="entry-subheader">
                    <span>${act.role}</span>
                    <span class="date">${act.date}</span>
                </div>
                <ul>
                    ${act.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
                </ul>
            `;
      actSection.appendChild(entry);
    });
    container.appendChild(actSection);
  }

  // Skills
  if (data.skills) {
    const skillsSection = createSection(t.skills);

    if (data.skills.languages) {
      const langEntry = document.createElement("div");
      langEntry.className = "skills-entry";
      langEntry.innerHTML = `<strong>${t.languages}:</strong> ${data.skills.languages.join(", ")}`;
      skillsSection.appendChild(langEntry);
    }

    if (data.skills.technologies) {
      const techEntry = document.createElement("div");
      techEntry.className = "skills-entry";
      techEntry.innerHTML = `<strong>${t.technologies}:</strong> ${data.skills.technologies.join(", ")}`;
      skillsSection.appendChild(techEntry);
    }

    if (data.skills.interests) {
      const interestEntry = document.createElement("div");
      interestEntry.className = "skills-entry";
      interestEntry.innerHTML = `<strong>${t.interests}:</strong> ${data.skills.interests.join(", ")}`;
      skillsSection.appendChild(interestEntry);
    }

    container.appendChild(skillsSection);
  }
}

function createSection(title) {
  const section = document.createElement("section");
  const h2 = document.createElement("h2");
  h2.textContent = title;
  section.appendChild(h2);
  return section;
}

// Start the app
loadCV();
