const all = selector => document.querySelectorAll(selector)
all('[data-open]').forEach(button => button.onclick = () => document.getElementById(button.dataset.open).showModal())
all('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.onclick = e => {
    const r = dialog.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close()
  }
})
all('select').forEach(select => {
  const update = () => all('[data-values]').forEach(el => {
    el.textContent = select.dataset.prefix + el.dataset.values.split('|')[select.selectedIndex]
  })
  select.onchange = update
  update()
})
all('input').forEach(input => input.oninput = () => {
  const normalize = s => s.toLowerCase().replace(/ё/g,'е').replace(/[.,\s]/g,'')
  all('.place').forEach(row => row.hidden = !normalize(row.firstChild.data).includes(normalize(input.value)))
  document.querySelector('#empty').hidden = !!document.querySelector('.place:not([hidden])')
})
all('.team figure').forEach(fig => fig.onpointermove = event => {
  const rect = fig.getBoundingClientRect()
  fig.style.setProperty('--x',event.clientX - rect.left + 'px')
  fig.style.setProperty('--y',event.clientY - rect.top + 'px')
})
