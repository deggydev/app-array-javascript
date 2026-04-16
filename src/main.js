import './style.css'
import { mutabilidadInmutabilidad } from './mutabilidad-inmutabilidad.js'
import { usoMap } from './map.js'
import { Filter } from './filter.js'
import { reduce } from './reduce.js'
import { some } from './some.js'
import { every } from './every.js'
import { find } from './find.js'
import { includes } from './includes.js'
import { join } from './join.js'
import { concat } from './concat.js'
import { flatFlatmap } from './flat-flatmap.js'
import { sort } from './sort.js'

document.querySelector('#app').innerHTML = `
  <h1>Mutabilidad e Inmutabilidad</h1>
`

mutabilidadInmutabilidad()
usoMap()
Filter()
reduce()
some()
every()
find()
includes()
join()
concat()
flatFlatmap()
sort()




