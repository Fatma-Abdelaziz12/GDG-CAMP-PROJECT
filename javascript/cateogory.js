
async function getData() {
  const response = await fetch("../data.json");
  const data = await response.json();
  return data;
}

async function renderCourses() {
  const data = await getData();
  const courses = data.courses;
  const container = document.getElementById("courses-container");

  const coursesHTML = courses.map(course => `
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
renderCourses();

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
renderMentors();


async function getData() {
  const response = await fetch("../data.json");
  const data = await response.json();
  return data;
}

async function renderFeaturedCourses() {
  const data = await getData();
  const courses = data.courses;
  const container = document.getElementById("featured-courses");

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
renderFeaturedCourses();



document.getElementById("cart-btn").addEventListener("click",function(){
    window.location.href="../html/cart.html";
});