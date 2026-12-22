/*
 * Runs before the game itself and keeps one name for good, so an old copy of the page can still find it.
 * After a release the file names of the game change. A page from the browser cache then asks for files that are gone;
 * loading the page once more fetches the new one. It also shortens the opening for a tab that has seen it.
 */
;(function () {
  var root = document.documentElement
  var store = null
  try {
    store = window.sessionStorage
    if (store.getItem('null-academy-intro')) root.dataset.intro = 'singkat'
  } catch (e) {
    /* Storage is closed: the opening plays every time and nothing reloads by itself. */
  }
  function again() {
    try {
      if (!store || store.getItem('null-academy-muat')) return
      store.setItem('null-academy-muat', '1')
    } catch (e) {
      return
    }
    window.location.reload()
  }
  window.addEventListener(
    'error',
    function (e) {
      if (e.target && e.target.tagName === 'SCRIPT') again()
    },
    true,
  )
  window.addEventListener('null-academy-gagal', again)
})()
