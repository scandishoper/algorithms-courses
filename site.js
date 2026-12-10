const filters = document.querySelector('.filters');
if (filters) {
  const problems = [...document.querySelectorAll('.problem')];
  filters.hidden = false;
  filters.addEventListener('click', (event) => {
    const choice = event.target.closest('[data-filter]');
    if (!choice) return;
    filters.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed',String(button === choice)));
    problems.forEach(problem => {
      problem.hidden = choice.dataset.filter !== 'all' && problem.dataset.group !== choice.dataset.filter;
    });
    document.querySelector('.result-count').textContent = '共 ' + problems.filter(problem => !problem.hidden).length + ' 题';
  });
  const openLinkedProblem = () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.classList.contains('problem')) {
      if (target.hidden) filters.querySelector('[data-filter=all]').click();
      target.open = true;
      target.scrollIntoView();
    }
  };
  openLinkedProblem();
  window.addEventListener('hashchange', openLinkedProblem);
}
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.classList.add('arrive');
      observer.unobserve(entry.target);
    }
  }, {threshold:0.08});
  document.querySelectorAll('.plate,.section-head,.sticky,.curriculum li,.faq details').forEach(item => observer.observe(item));
}