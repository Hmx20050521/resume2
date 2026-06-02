/* ==========================================
   Canvas 粒子动画（Hero 区域）
   ========================================== */
const canvas = document.getElementById('heroCanvas');
const heroSection = document.querySelector('.hero-section');
const ctx = canvas ? canvas.getContext('2d') : null;
const particles = [];
const particleCount = 220;
const mouse = { x: null, y: null, active: false };
const colors = [
  'rgba(115, 202, 255, ALPHA)',
  'rgba(89, 153, 255, ALPHA)',
  'rgba(211, 238, 255, ALPHA)',
];

function resizeCanvas() {
  if (!canvas || !heroSection) return;
  canvas.width = window.innerWidth;
  canvas.height = heroSection.offsetHeight;
}

const random = (min, max) => Math.random() * (max - min) + min;

class Particle {
  constructor() {
    this.reset();
    this.color = colors[Math.floor(random(0, colors.length))];
  }

  reset() {
    this.x = random(0, canvas ? canvas.width : window.innerWidth);
    this.y = random(0, canvas ? canvas.height : 800);
    this.vx = random(-0.24, 0.24);
    this.vy = random(-0.14, 0.14);
    this.size = random(1.6, 3.8);
    this.alpha = random(0.28, 0.72);
    this.flowX = random(-0.08, 0.08);
    this.flowY = random(-0.08, 0.08);
  }

  update() {
    const flowStrength = 0.03;
    this.vx += Math.cos(this.y * 0.006) * flowStrength + this.flowX;
    this.vy += Math.sin(this.x * 0.006) * flowStrength + this.flowY;

    if (mouse.active && mouse.x !== null && mouse.y !== null) {
      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const influence = 180;
      if (distance < influence) {
        const force = (1 - distance / influence) * 1.2;
        const angle = Math.atan2(dy, dx);
        this.vx += Math.cos(angle) * force;
        this.vy += Math.sin(angle) * force;
      }
    }

    this.vx *= 0.92;
    this.vy *= 0.92;
    this.x += this.vx;
    this.y += this.vy;

    const w = canvas ? canvas.width : window.innerWidth;
    const h = canvas ? canvas.height : 800;
    if (this.x < -40 || this.x > w + 40 || this.y < -40 || this.y > h + 40) {
      this.reset();
      this.x = random(0, w);
      this.y = random(0, h);
    }
  }

  draw() {
    if (!ctx) return;
    ctx.save();
    ctx.beginPath();
    ctx.shadowBlur = 24;
    ctx.shadowColor = this.color.replace('ALPHA', `${this.alpha * 0.9}`);
    ctx.fillStyle = this.color.replace('ALPHA', `${this.alpha}`);
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

function initParticles() {
  particles.length = 0;
  for (let i = 0; i < particleCount; i += 1) {
    particles.push(new Particle());
  }
}

function drawConnections() {
  if (!ctx) return;
  const threshold = 105;
  const highlightRadius = 180;
  ctx.beginPath();
  for (let i = 0; i < particles.length; i += 1) {
    const p1 = particles[i];
    for (let j = i + 1; j < particles.length; j += 1) {
      const p2 = particles[j];
      const dx = p1.x - p2.x;
      const dy = p1.y - p2.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < threshold) {
        let opacity = (1 - distance / threshold) * 0.14;
        let color = `rgba(115, 202, 255, ${opacity})`;
        if (mouse.active && mouse.x !== null && mouse.y !== null) {
          const midX = (p1.x + p2.x) / 2;
          const midY = (p1.y + p2.y) / 2;
          const mx = midX - mouse.x;
          const my = midY - mouse.y;
          const mouseDist = Math.sqrt(mx * mx + my * my);
          if (mouseDist < highlightRadius) {
            const highlight = (1 - mouseDist / highlightRadius) * 0.4;
            const glow = Math.min(0.55, highlight + opacity);
            color = `rgba(189, 237, 255, ${glow})`;
            ctx.lineWidth = 1.2;
          } else {
            ctx.lineWidth = 1;
          }
        } else {
          ctx.lineWidth = 1;
        }
        ctx.strokeStyle = color;
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
      }
    }
  }
  ctx.stroke();
}

function render() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(function (particle) {
    particle.update();
    particle.draw();
  });
  drawConnections();
  requestAnimationFrame(render);
}

if (heroSection) {
  heroSection.addEventListener('mousemove', function (event) {
    var rect = heroSection.getBoundingClientRect();
    mouse.x = event.clientX - rect.left;
    mouse.y = event.clientY - rect.top;
    mouse.active = true;
  });

  heroSection.addEventListener('mouseleave', function () {
    mouse.active = false;
  });
}

window.addEventListener('resize', function () {
  resizeCanvas();
  initParticles();
});

/* ==========================================
   页码导航 —— 点击切换内容面板
   ========================================== */
var contentSections = document.querySelectorAll('.content-section');
var panelIds = [
  'panel-about',
  'panel-education',
  'panel-work',
  'panel-ai',
  'panel-skills',
  'panel-society',
  'panel-awards'
];
var currentPanelIndex = 0;

function switchToPanel(index) {
  if (index === currentPanelIndex) return;

  contentSections.forEach(function (sec) { sec.classList.remove('active'); });
  var targetPanel = document.getElementById(panelIds[index]);
  if (targetPanel) {
    targetPanel.classList.add('active');
    targetPanel.style.animation = 'none';
    targetPanel.offsetHeight;
    targetPanel.style.animation = '';
  }

  pageNavBtns.forEach(function (btn, i) {
    btn.classList.toggle('active', i === index);
  });

  currentPanelIndex = index;
}

var pageNavBtns = document.querySelectorAll('.page-nav-btn');
pageNavBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    var index = parseInt(btn.getAttribute('data-index'), 10);
    if (!isNaN(index) && index >= 0 && index < 7) {
      switchToPanel(index);
    }
  });
});

// 键盘左右箭头切换
document.addEventListener('keydown', function (e) {
  var resumeSection = document.getElementById('resume');
  if (!resumeSection) return;
  var rect = resumeSection.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > window.innerHeight) return;

  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    e.preventDefault();
    switchToPanel((currentPanelIndex + 1) % 7);
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    e.preventDefault();
    switchToPanel((currentPanelIndex - 1 + 7) % 7);
  }
});

/* ==========================================
   任务按钮交互（工作经历 & 社团工作）
   ========================================== */
function initTaskButtons() {
  var allTaskGroups = document.querySelectorAll('.work-tasks, .society-tasks');

  allTaskGroups.forEach(function (group) {
    var buttons = group.querySelectorAll('.task-btn');
    var container = group.closest('.work-item') || group.closest('.society-item');
    var detailElements = container.querySelectorAll('.task-detail');

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();

        var isActive = btn.classList.contains('active');

        // 同组互斥
        buttons.forEach(function (b) { b.classList.remove('active'); });

        // 隐藏所有详情
        detailElements.forEach(function (d) { d.style.display = 'none'; });

        if (isActive) {
          // 点击已激活 → 收起
          return;
        }

        // 激活当前按钮
        btn.classList.add('active');

        // 显示对应详情
        var taskId = btn.getAttribute('data-task');
        var detailEl = document.getElementById('task-' + taskId);
        if (detailEl) {
          detailEl.style.display = 'block';
        }
      });
    });
  });
}

/* ==========================================
   数字滚动计数器
   ========================================== */
function initCounters() {
  var counters = document.querySelectorAll('.biz-num');
  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var el = entry.target;
          var target = Number(el.getAttribute('data-target'));
          var isPercent = target <= 100 && target !== 8;
          var start = 0;
          var duration = 1400;
          var stepTime = 16;
          var steps = Math.ceil(duration / stepTime);
          var increment = target / steps;
          var counter = setInterval(function () {
            start += increment;
            if (start >= target) {
              clearInterval(counter);
              el.textContent = isPercent ? target + '%' : target;
            } else {
              el.textContent = isPercent
                ? Math.floor(start) + '%'
                : Math.floor(start);
            }
          }, stepTime);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach(function (counter) { observer.observe(counter); });
}

/* ==========================================
   邮箱复制
   ========================================== */
function initCopyEmail() {
  var copyButton = document.getElementById('copyEmail');
  if (!copyButton) return;
  copyButton.addEventListener('click', function () {
    var email = '180221645@qq.com';
    try {
      navigator.clipboard.writeText(email).then(function () {
        copyButton.textContent = '已复制 ✓';
        setTimeout(function () {
          copyButton.textContent = '复制邮箱';
        }, 1800);
      });
    } catch (e) {
      window.location.href = 'mailto:' + email;
    }
  });
}

/* ==========================================
   初始化
   ========================================== */
function init() {
  // Canvas
  if (canvas) {
    resizeCanvas();
    initParticles();
    render();
  }

  // 任务按钮
  initTaskButtons();

  // 计数器
  initCounters();

  // 邮箱复制
  initCopyEmail();
}

window.addEventListener('DOMContentLoaded', init);
