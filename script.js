const CV_FILE = "./cv/cv-es.json";

const translations = {
  en: {
    education: "Education",
    experience: "Experience",
    activities: "Activities & Leadership",
    skills: "Skills & Interests",
    languages: "Languages",
    frontend: "Frontend",
    backend: "Backend",
    databases: "Databases",
    tools: "Tools",
    interests: "Interests",
  },
  es: {
    education: "Educación",
    experience: "Experiencia Profesional",
    activities: "Actividades y Liderazgo",
    skills: "Habilidades e Intereses",
    languages: "Idiomas",
    frontend: "Frontend",
    backend: "Backend",
    databases: "Bases de Datos",
    tools: "Herramientas",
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
  const header = document.createElement('header');
  header.innerHTML = `
      <h1>${data.header.name}</h1>
      ${data.header.title ? `<div class="profile-title" style="font-weight: bold; font-size: 11pt; margin-bottom: 4pt; text-align: center;">${data.header.title}</div>` : ''}
      <div class="contact-info">
          <span>${data.header.address}</span>
          ${data.header.phone ? `<span>${data.header.phone}</span>` : ''}
          <span><a href="mailto:${data.header.email}">${data.header.email}</a></span>
          ${data.header.linkedin ? `<span><a href="${data.header.linkedin}" target="_blank">${data.header.linkedin.replace(/^https?:\/\/(www\.)?/, '')}</a></span>` : ''}
          ${data.header.website ? `<span><a href="${data.header.website}" target="_blank">${data.header.website.replace(/^https?:\/\/(www\.)?/, '')}</a></span>` : ''}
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
                ${edu.details && edu.details.length > 0 ? `<ul>${edu.details.map((detail) => `<li>${detail}</li>`).join("")}</ul>` : ""}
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

    Object.entries(data.skills).forEach(([key, values]) => {
      if (Array.isArray(values) && values.length > 0) {
        const entry = document.createElement("div");
        entry.className = "skills-entry";
        // Use translation if available, otherwise capitalize key
        const label = t[key] || key.charAt(0).toUpperCase() + key.slice(1);
        entry.innerHTML = `<strong>${label}:</strong> ${values.join(", ")}`;
        skillsSection.appendChild(entry);
      }
    });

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
