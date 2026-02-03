const users = [
  {
    id: 1,
    fullName: "Sarah Jenkins",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    profession: "UX/UI Designer",
    description: "Passionate about creating intuitive digital experiences and accessible interfaces. 5+ years of experience in mobile app design.",
    tags: ["Design", "Figma", "Accessibility"]
  },
  {
    id: 2,
    fullName: "Michael Chen",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    profession: "Frontend Developer",
    description: "Specializing in React ecosystem and performance optimization. Loves turning complex problems into simple, elegant code.",
    tags: ["React", "JavaScript", "Web Perf"]
  },
  {
    id: 3,
    fullName: "Amara Okafor",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80",
    profession: "Marketing Strategist",
    description: "Helping brands find their voice through data-driven storytelling and community engagement strategies.",
    tags: ["Marketing", "SEO", "Content"]
  },
  {
    id: 4,
    fullName: "David Miller",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    profession: "Project Manager",
    description: "Agile certified leader focused on team efficiency and delivering projects on time without burnout.",
    tags: ["Management", "Agile", "Scrum"]
  },
  
];

var sum=''

users.forEach(function(elem){
   sum = sum + `<div class="card">
            <img src="${elem.image}" alt="">
            <h3>${elem.fullName}</h3>
            <h4>${elem.profession}</h4>
            <p>${elem.description}</p>
        </div>`
   
})

var main = document.querySelector('main')

main.innerHTML=sum 

