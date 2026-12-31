/* Connexió amb el registre de notes de la professora. És comuna a totes les sales.
   url: l'adreça /exec de l'aplicació «Registre del Taller» (Google Apps Script). Si és buida, els jocs funcionen igual i no s'envia res.
   El nom i el grup només es guarden mentre la pestanya és oberta. Aquí no hi ha d'anar mai cap contrasenya ni l'enllaç del full. */
window.Registre = (() => {
'use strict'
const url = ''
let grups = null
const llegeix = r => { if (!r.ok) throw Error('XARXA'); return r.json() }
const R = {
  get actiu() { return !!R.url }, url,
  grups: () => grups ||= fetch(R.url).then(llegeix).then(x => { if (!x.ok || !x.grups.length) throw Error('GRUPS'); return x.grups }).catch(e => { grups = null; throw e }),
  /* Mateix id = mateix intent: si es torna a enviar, no surt dues vegades */
  envia: d => fetch(R.url, { method: 'POST', body: JSON.stringify(d) }).then(llegeix).then(x => { if (!x.ok) throw Error(x.error || 'DESA'); return x.nota }),
  id: () => crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => (crypto.getRandomValues(new Uint8Array(1))[0] & 15).toString(16)),
  get qui() { try { return JSON.parse(sessionStorage.getItem('taller:qui')) } catch { return R._q || null } },
  set qui(q) { R._q = q; try { q ? sessionStorage.setItem('taller:qui', JSON.stringify(q)) : sessionStorage.removeItem('taller:qui') } catch {} }
}
return R
})()
