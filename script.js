const users = [
  {
    fullname: "Sonu Sharma",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    profession: "Frontend Developer",
    description:
      "Passionate UI developer with strong skills in JavaScript, React, and modern CSS frameworks.",
    tags: ["JavaScript", "HTML", "CSS", "React.js", "Next.js"],
  },
  {
    fullname: "Neha Kapoor",
    image: "https://randomuser.me/api/portraits/women/66.jpg",
    profession: "UI/UX Designer",
    description:
      "Creative designer with a focus on user-centered design and smooth digital experiences.",
    tags: ["Figma", "UX Research", "Prototyping"],
  },
  {
    fullname: "Rohit Verma",
    image: "https://randomuser.me/api/portraits/men/33.jpg",
    profession: "Backend Engineer",
    description:
      "Expert in Node.js, API development, and cloud architecture with 5 years of real-world experience.",
    tags: ["Node.js", "MongoDB", "AWS"],
  },
  {
    fullname: "Priya Singh",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
    profession: "Product Manager",
    description:
      "Strategic thinker who blends technology and business to deliver customer-focused products experience..",
    tags: ["Product Strategy", "Scrum", "Leadership"],
  },
  {
    fullname: "Harshit Mehra",
    image: "https://randomuser.me/api/portraits/men/10.jpg",
    profession: "Full Stack Developer",
    description:
      "End-to-end developer who loves building scalable systems and beautiful UI.",
    tags: ["React", "Node.js", "MongoDB", "Express"],
  },
  {
    fullname: "Aditi Mishra",
    image: "https://randomuser.me/api/portraits/women/30.jpg",
    profession: "Data Analyst",
    description:
      "Data-driven professional skilled in visualization, dashboards, and statistical modeling.",
    tags: ["SQL", "Python", "Tableau"],
  },
  {
    fullname: "Karan Patel",
    image: "https://randomuser.me/api/portraits/men/20.jpg",
    profession: "DevOps Engineer",
    description:
      "Automation specialist who builds CI/CD pipelines and maintains cloud infrastructure.",
    tags: ["Docker", "Kubernetes", "Jenkins"],
  },
  {
    fullname: "Simran Kaur",
    image: "https://randomuser.me/api/portraits/women/18.jpg",
    profession: "AI/ML Engineer",
    description:
      "Machine learning engineer passionate about deep learning and intelligent systems.",
    tags: ["Python", "TensorFlow", "Machine Learning"],
  },
];
let sum = "";
users.forEach(function (elem) {
  sum =
    sum +
    `<div class="user-card">
        <img
          src="${elem.image}"
          alt="User Image"
          class="user-img"
        />
        <h2 class="fullname">${elem.fullname}</h2>
        <h4 class="profession">${elem.profession}</h4>
        <p class="description">${elem.description}</p>
        <div class="tags">
            ${elem.tags
              .map(function (tag) {
                return "<span>" + tag + "</span>";
              })
              .join("")}
        </div>
      </div>`;
});
let main = document.querySelector("main");
main.innerHTML = sum;
