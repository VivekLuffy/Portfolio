// ================= MENU TOGGLE =================
$(document).ready(function () {

  $('#menu').click(function () {
    $(this).toggleClass('fa-times');
    $('.navbar').toggleClass('nav-toggle');
  });

  // ================= SCROLL EVENTS =================
  $(window).on('scroll load', function () {

    $('#menu').removeClass('fa-times');
    $('.navbar').removeClass('nav-toggle');

    // Scroll Top Button
    if (window.scrollY > 60) {
      document.querySelector('#scroll-top').classList.add('active');
    } else {
      document.querySelector('#scroll-top').classList.remove('active');
    }

    // Scroll Spy
    $('section').each(function () {
      let height = $(this).height();
      let offset = $(this).offset().top - 200;
      let top = $(window).scrollTop();
      let id = $(this).attr('id');

      if (top > offset && top < offset + height) {
        $('.navbar ul li a').removeClass('active');
        $('.navbar').find(`[href="#${id}"]`).addClass('active');
      }
    });

  });

});


// ================= PAGE TITLE CHANGE =================
document.addEventListener('visibilitychange', function () {
  if (document.visibilityState === "visible") {
    document.title = "Portfolio | Vivek Saklani";
  } else {
    document.title = "Come Back To Portfolio";
  }
});


// ================= TYPED JS =================
var typed = new Typed(".typing-text", {
  strings: [
    "frontend development",
    "backend development",
    "web designing",
    "android development",
    "web development",
    "video editing"
  ],
  loop: true,
  typeSpeed: 50,
  backSpeed: 25,
  backDelay: 500,
});


// ================= FETCH DATA =================
async function fetchData(type = "skills") {
  const url = type === "skills"
    ? "skills.json"
    : "./projects/projects.json";

  const response = await fetch(url);
  return await response.json();
}


// ================= SHOW SKILLS =================
function showSkills(skills) {
  let skillsContainer = document.getElementById("skillsContainer");
  let skillHTML = "";

  skills.forEach(skill => {
    skillHTML += `
      <div class="bar">
        <div class="info">
          <img src="${skill.icon}" alt="skill" />
          <span>${skill.name}</span>
        </div>
      </div>`;
  });

  skillsContainer.innerHTML = skillHTML;
}


// ================= SHOW PROJECTS (UNCHANGED) =================
function showProjects(projects) {
  let projectsContainer = document.querySelector("#work .box-container");
  let projectHTML = "";

  projects.slice(0, 10)
    .filter(project => project.category != "android")
    .forEach(project => {

      projectHTML += `
        <div class="box tilt">
          <img draggable="false" src="./assets/images/projects/${project.image}.png" alt="project" />
          <div class="content">
            <div class="tag">
              <h3>${project.name}</h3>
            </div>
            <div class="desc">
              <p>${project.desc}</p>
              <div class="btns">
                <a href="${project.links.code}" class="btn" target="_blank">
                  Code <i class="fas fa-code"></i>
                </a>
              </div>
            </div>
          </div>
        </div>`;
    });

  projectsContainer.innerHTML = projectHTML;

  // tilt
  VanillaTilt.init(document.querySelectorAll(".tilt"), {
    max: 15,
  });

  // scroll reveal
  srtop.reveal('.work .box', { interval: 200 });
}


// ================= LOAD DATA =================
fetchData().then(data => showSkills(data));
fetchData("projects").then(data => showProjects(data));


// ================= SCROLL REVEAL (ONLY ONCE) =================
const srtop = ScrollReveal({
  origin: 'top',
  distance: '80px',
  duration: 1000,
  reset: true
});

srtop.reveal('.home .content', { delay: 200 });
srtop.reveal('.about .content', { delay: 200 });
srtop.reveal('.skills .container', { interval: 200 });
srtop.reveal('.education .box', { interval: 200 });
srtop.reveal('.experience .container', { interval: 200 });
srtop.reveal('.contact .container', { delay: 200 });


// ================= EMAILJS =================
(function () {
  emailjs.init("V1T4oOF1-su2Xmo13");
})();

function sendMail() {
  let params = {
    user_name: document.getElementById("name").value,
    user_email: document.getElementById("email").value,
    user_phone: document.getElementById("phone").value,
    message: document.getElementById("message").value
  };

  emailjs.send("service_wvxpmjw", "template_emxcovp", params)
    .then(function () {
      alert("✅ Email Sent Successfully!");
      document.getElementById("contact-form").reset();
      location.reload();
    })
    .catch(function (error) {
      alert("❌ Failed to send email");
      console.log(error);
    });
}