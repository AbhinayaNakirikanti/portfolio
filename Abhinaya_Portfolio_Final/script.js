// Dark theme is now the default
// contact form -> mailto
document.getElementById('contactForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const name=document.getElementById('name').value;
  const email=document.getElementById('email').value;
  const message=document.getElementById('message').value;
  const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${message}`;
  window.location.href = `mailto:nakirikantiabhinaya@gmail.com?subject=Portfolio Contact from ${encodeURIComponent(name)}&body=${body}`;
});

// reveal on scroll
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry => {
    if(entry.isIntersecting) entry.target.classList.add('revealed');
  });
},{threshold:0.12});

document.querySelectorAll('.card, .hero, .glass, .profile-card').forEach(el => observer.observe(el));
