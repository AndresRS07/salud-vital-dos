// Salud Vital — JS Principal
// Marca el enlace activo en la navegación
document.addEventListener('DOMContentLoaded', () => {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === current) a.classList.add('active');
    else a.classList.remove('active');
  });
});
