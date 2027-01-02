// Somebody came straight to a project page, so there's no home page around it.
{
const el = document.querySelector('article'), path = () => location.pathname.replace(/(.)\/$/, '$1'), mine = path();
Sky.now(); setInterval(Sky.now, 20000);
Pages.all['/' + el.id].build(); Sky.bloom(el.querySelector('.lotus')).rest();
// If they opened it from the home page and then refreshed, the back button has to load the home page again
addEventListener('popstate', () => { if (path() !== mine) location.reload(); });
}
