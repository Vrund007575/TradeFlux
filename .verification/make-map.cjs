const data=require('./land.json')
const paths=data.features.map(({geometry})=>geometry.coordinates.map(ring=> 'M'+ring.map(([x,y])=>[Math.round((287+x*1.77)*10)/10,Math.round((151-y*1.78)*10)/10].join(',')).join(' ')+'Z').join('')).join('')
require('fs').writeFileSync('apps/web/public/continents.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 246"><!-- Natural Earth 1:110m land, public domain --><defs><pattern id="dots" width="4.3" height="4.3" patternUnits="userSpaceOnUse"><circle cx="2.15" cy="2.15" r="1.53"/></pattern></defs><path fill="url(#dots)" d="'+paths+'"/></svg>')
