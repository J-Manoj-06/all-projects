// Minimal interactive behaviors to demonstrate the premium UI
document.addEventListener('DOMContentLoaded',()=>{
  // Particles on mockup canvas
  const canvas = document.getElementById('particles');
  if(canvas){
    const ctx = canvas.getContext('2d');
    function resize(){canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight}
    resize(); window.addEventListener('resize',resize);
    const particles = Array.from({length:26}).map(()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,r:Math.random()*1.6+0.6,dx:(Math.random()-0.5)/1.8,dy:-Math.random()*0.2-0.05,alpha:Math.random()*0.6+0.2}));
    function step(){ctx.clearRect(0,0,canvas.width,canvas.height);particles.forEach(p=>{p.x+=p.dx;p.y+=p.dy;if(p.y< -10){p.y=canvas.height+10;p.x=Math.random()*canvas.width}ctx.beginPath();ctx.fillStyle='rgba(255,230,200,'+p.alpha+')';ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill()});requestAnimationFrame(step)}
    step();
  }

  // Product card tilt
  document.querySelectorAll('.product-card, .category-card, .grid-item').forEach(el=>{
    el.addEventListener('pointermove',e=>{
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width/2);
      const dy = e.clientY - (r.top + r.height/2);
      el.style.transform = `perspective(900px) rotateX(${ -dy/20 }deg) rotateY(${ dx/20 }deg) translateZ(8px)`;
    });
    el.addEventListener('pointerleave',()=>{el.style.transform='';el.style.transition='transform 450ms cubic-bezier(.2,.9,.25,1)'});
  });

  // Open product modal quick demo
  document.querySelectorAll('.product-card').forEach(card=>{
    card.addEventListener('click',()=>{
      const modal = document.getElementById('productModal');
      modal.setAttribute('aria-hidden','false');
      document.body.style.overflow='hidden';
      // simple populate
      modal.querySelector('.product-name').textContent = card.querySelector('.product-title')?.textContent||'Artisan Piece';
      modal.querySelector('.product-price').textContent = card.querySelector('.product-meta')?.textContent||'$99';
    });
  });
  document.querySelectorAll('.modal-close').forEach(b=>b.addEventListener('click',()=>{const m=b.closest('.modal');m.setAttribute('aria-hidden','true');document.body.style.overflow='auto'}));

  // Live preview text
  const custom = document.getElementById('customText');
  const preview = document.getElementById('previewText');
  if(custom && preview){custom.addEventListener('input',e=>{preview.textContent = e.target.value || 'Your Name Here'});
  }

  // Finder wizard simple flow
  const wizardGo = document.getElementById('wizardGo');
  if(wizardGo){wizardGo.addEventListener('click',()=>{
    alert('We recommend: Walnut Personalized Plaque — a timeless choice. (Demo)');
  })}

  // Hero CTA animation micro-interaction
  document.querySelectorAll('.cta.primary').forEach(btn=>{
    btn.addEventListener('mouseenter',()=>{btn.style.transform='translateY(-4px)';btn.style.boxShadow='0 18px 48px rgba(224,144,61,0.2)'});
    btn.addEventListener('mouseleave',()=>{btn.style.transform='';btn.style.boxShadow=''});
  });

  // Parallax hero background on scroll
  const heroBg = document.querySelector('.hero-bg');
  window.addEventListener('scroll',()=>{
    const y = window.scrollY; if(heroBg) heroBg.style.transform = `translateY(${y*0.12}px)`;
  });

});
