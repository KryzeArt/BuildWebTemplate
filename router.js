(() => {
  const toPath = value => '#/' + String(value || '').replace(/^#?\/?/, '').replace(/^home$/, '');

  function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    if (!parts[0]) parts[0] = 'home';
    return parts;
  }

  window.SiteRouter = {route, toPath};
  window.addEventListener('hashchange', () => window.dispatchEvent(new Event('site-route-change')));
})();
