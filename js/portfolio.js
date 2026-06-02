const wheel = document.getElementById('wheelNav');
const sections = document.querySelectorAll('.content-section');
const wheelSlices = document.querySelectorAll('.wheel-slice');
const taskBtns = document.querySelectorAll('.task-btn');

let currentSection = 0;

const sectionMap = {
  'about': 0,
  'work': 1,
  'education': 2,
  'society': 3,
  'awards': 4,
  'skills': 5,
};

const rotationAngles = [0, -60, -120, -180, -240, -300];

const switchSection = (index) => {
  if (currentSection === index) return;
  
  sections[currentSection].classList.remove('active');
  currentSection = index;
  sections[currentSection].classList.add('active');
  
  const angle = rotationAngles[index];
  wheel.style.setProperty('--spin-angle', `${angle}deg`);
  wheel.classList.add('rotating');
  
  setTimeout(() => {
    wheel.classList.remove('rotating');
  }, 800);
};

wheelSlices.forEach((slice) => {
  slice.addEventListener('click', () => {
    const section = slice.getAttribute('data-section');
    const index = sectionMap[section];
    switchSection(index);
  });
});

taskBtns.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    
    const allBtns = btn.parentElement.querySelectorAll('.task-btn');
    allBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    
    const taskId = btn.getAttribute('data-task');
    const detailElement = document.getElementById(`task-${taskId}`);
    
    const allDetails = btn.parentElement.parentElement.querySelectorAll('.task-detail');
    allDetails.forEach((detail) => {
      detail.style.display = 'none';
    });
    
    if (detailElement) {
      detailElement.style.display = 'block';
    }
  });
});

window.addEventListener('DOMContentLoaded', () => {
  sections[0].classList.add('active');
});
