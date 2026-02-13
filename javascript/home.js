
async function getData() {
  const response = await fetch("../data.json");
  const data = await response.json();
  return data;
}

async function renderCourses() {
  const data = await getData();
  const courses = data.courses;
  const container = document.getElementById("courses-container");

  const coursesHTML = courses.slice(0, 4).map(course => `
    <div class="course-card">
      <img src="${course.image}" />
      <h3>${course.title}</h3>
      <p>Mentor: ${course.mentor}</p>
      <p>Category: ${course.category}</p>
      <p>Price: $${course.price}</p>
      <p>⭐ ${course.rating}</p>
    </div>
  `).join("");

  container.innerHTML = coursesHTML;
}

let allMentors = [];

async function renderMentors() {
    const data = await getData();
    allMentors = data.mentors;
    
    const container = document.getElementById("instructors-container");
    
    display(allMentors.slice(0, 4), container);
}

function display(dataArray, container) {
    container.innerHTML = dataArray.map(mentor => `
        <div class="instructor-card">
            <img src="${mentor.image}" />
            <h3>${mentor.name}</h3>
            <p>Job: ${mentor.jobTitle}</p>
            <p>Rating: ⭐ ${mentor.rating}</p>
        </div>
    `).join("");
}

const btn = document.getElementById("see-all-btn");
btn.addEventListener("click", (e) => {
    e.preventDefault();
    const container = document.getElementById("instructors-container");
    display(allMentors, container); 
    btn.style.display = "none";
});


async function renderTestimonials() {
  const data = await getData();
  const testimonials = data.testimonials;
  const container = document.getElementById("testimonial-container");

  const testimonialsHTML = testimonials.map(test => `
    <div class="testimonial-card">
    <div class="user">
      <img  src="${test.image}" />
      <h3>${test.name}</h3>
      <p>Job: ${test.job}</p>
      <p>⭐ ${test.rating}</p>
      <p>"${test.comment}"</p>
    </div>
    </div>
  `).join("");

  container.innerHTML = testimonialsHTML;
}
renderCourses();
renderMentors();
renderTestimonials();

const slider = document.getElementById("testimonial-container");

const next = document.getElementById("next");
const prev = document.getElementById("prev");

next.addEventListener("click", () => {
  slider.scrollLeft += 350;
});

prev.addEventListener("click", () => {
  slider.scrollLeft -= 350;
});



document.getElementById("log-in-btn").addEventListener("click",function(){
    window.location.href="../html/login.html";
});
document.getElementById("sign-up-btn").addEventListener("click",function(){
    window.location.href="../html/signup.html";
});
document.getElementById("cart-btn").addEventListener("click",function(){
    window.location.href="../html/cart.html";
});