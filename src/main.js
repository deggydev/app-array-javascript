import './style.css'
import { mutabilidadInmutabilidad } from './mutabilidad-inmutabilidad.js'
import { usoMap } from './map.js'
import { Filter } from './filter.js'
import { reduce } from './reduce.js'
import { some } from './some.js'

document.querySelector('#app').innerHTML = `
  <h1>Mutabilidad e Inmutabilidad</h1>
`

mutabilidadInmutabilidad()
usoMap()
Filter()
reduce()
some()

