const projects = [
  {
    id: 1,
    title: "Corporate Dashboard System",
    description: "Pellentesque habitant morbi tristique senectus et netus.",
    category: "Web design",
    isFeatured: false,
    date: "2024",
    tags: ["HTML", "CSS", "JavaScript"],
    image:
      "https://bootstrapmade.com/content/demo/Orbit/assets/img/portfolio/portfolio-2.webp",
  },
  {
    id: 2,
    title: "Smart Finance Application",
    description: "Maecenas tempus tellus eget condimentum rhoncus.",
    category: "Mobile App",
    isFeatured: true,
    date: "2024",
    tags: ["Flutter", "Dart", "Firebase"],
    image:
      "https://bootstrapmade.com/content/demo/Orbit/assets/img/portfolio/portfolio-4.webp",
  },
  {
    id: 3,
    title: "Fashion Label Identity",
    description: "Donec quam felis ultricies nec pellentesque pretium.",
    category: "branding",
    isFeatured: false,
    date: "2023",
    tags: ["Photoshop", "Illustrator", "InDesign"],
    image:
      "https://bootstrapmade.com/content/demo/Orbit/assets/img/portfolio/portfolio-6.webp",
  },
  {
    id: 4,
    title: "FE-Learning Platform Design",
    description: "Aenean leo ligula porttitor eu consequat vitae.",
    category: "UI/UX",
    isFeatured: false,
    date: "2024",
    tags: ["Figma", "Principle"],
    image:
      "https://bootstrapmade.com/content/demo/Orbit/assets/img/portfolio/portfolio-8.webp",
  },
  {
    id: 5,
    title: "Social Media Platform",
    description: "Vivamus elementum semper nisi quisque rutrum.",
    category: "web design",
    isFeatured: false,
    date: "2023",
    tags: ["React", "MongoDB"],
    image:
      "https://bootstrapmade.com/content/demo/Orbit/assets/img/portfolio/portfolio-1.webp",
  },
  {
    id: 6,
    title: "Health Monitoring App",
    description: "Nullam quis ante etiam sit amet orci eget.",
    category: "Mobile Apps",
    isFeatured: false,
    date: "2024",
    tags: ["Flutter", "aws"],
    image:
      "https://bootstrapmade.com/content/demo/Orbit/assets/img/portfolio/portfolio-3.webp",
  },
  {
    id: 7,
    title: "Banking Dashboard Redesign",
    description: "Curabitur ullamcorper ultricies nisi nam eget dui.",
    category: "UI/UX",
    isFeatured: true,
    date: "2024",
    tags: ["Sketch", "Zeplin"],
    image:
      "https://bootstrapmade.com/content/demo/Orbit/assets/img/portfolio/portfolio-7.webp",
  },
  {
    id: 8,
    title: "Tech Company Rebranding",
    description: "Etiam rhoncus maecenas tempus tellus condimentum.",
    category: "Branding",
    isFeatured: false,
    date: "2023",
    tags: ["InDesign", "Motion"],
    image:
      "https://bootstrapmade.com/content/demo/Orbit/assets/img/portfolio/portfolio-9.webp",
  },
];

const id = new URLSearchParams(location.search).get("id");
const projectInfo = projects.find((p) => p.id === +id);

let projectContainer = document.createElement("div");
projectContainer.className = "projectinfo";

console.log(projectContainer);
document.body.appendChild(projectContainer);
document.title = projectInfo.title;


  let tools = "";
  let featured = "";
  let layer = "";

  for (let i = 0; i < projectInfo.tags.length; i++) {
    tools += `<div class="tool">${projectInfo.tags[i]}</div>`;
  }

  if (projectInfo.isFeatured) {
    featured = `<div class="featured">
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="currentColor" class="icon icon-tabler icons-tabler-filled icon-tabler-star"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z" /></svg>
        featured</div>`;
    layer = `<div class="featuredimglayer">
        </div>`;
  }
  projectContainer.innerHTML += `
  <div class="project">
            
        <div class="projectimg">
            ${layer}            
            <div class="projecttype">${projectInfo.category}</div>
            <div class="imglayer">
            </div>
            ${featured}
            <img src=${projectInfo.image} alt=${projectInfo.title} loading="lazy">
            <div class="imgicons">
            <div class="imgicon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-eye"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /><path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" /></svg>
            </div>
            <div class="imgicon">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-circles-relation"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M9.183 6.117a6 6 0 1 0 4.511 3.986" /><path d="M14.813 17.883a6 6 0 1 0 -4.496 -3.954" /></svg>
            </div>
            </div>
        </div>
            <div class="projectdetails">
                <p class="dashboard">${projectInfo.title}</p>
                <p class="dashboard-desc">${projectInfo.description}</p>
                <hr>
                <div class="tool-year">
                    <div class="tools">${tools} </div>
                    <p class="year">${projectInfo.date}</p>
                </div>                
            </div>  
        </div>`;