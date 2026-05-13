const fs = require('fs');
const code = fs.readFileSync('crosswordSolver.js','utf8');
const vm = require('vm');
const sandbox = {module:{exports:{}}};
vm.createContext(sandbox);
vm.runInContext(code + '\nmodule.exports={findSlots};', sandbox);
const {findSlots} = sandbox.module.exports;
const rows=4, cols=4;
const digits=['.','1','2','3','4'];
let found=false;
function countStarts(grid, r, c) {
  if (grid[r][c]==='.') return 0;
  let count=0;
  const left = c===0 || grid[r][c-1]==='.';
  const right = c+1<cols && grid[r][c+1] && grid[r][c+1] !== '.';
  if (left && right) count++;
  const up = r===0 || grid[r-1][c]==='.';
  const down = r+1<rows && grid[r+1] && grid[r+1] !== '.';
  if (up && down) count++;
  return count;
}
function validPrefix(grid, r, c) {
  const ch = grid[r][c];
  if (ch === '.') return true;
  const digit = parseInt(ch,10);
  const count=countStarts(grid, r, c);
  if (count > digit) return false;
  // if right/down neighbor determined and cannot satisfy future, prune
  return true;
}
function search(grid, pos) {
  if (found) return;
  if (pos===rows*cols) {
    const s=grid.map(r=>r.join('')).join('\n');
    const slots=findSlots(grid);
    if (slots && slots.length>0) {
      console.log('FOUND');
      console.log(s);
      console.log(JSON.stringify(slots,null,2));
      found=true;
    }
    return;
  }
  const r=Math.floor(pos/cols), c=pos%cols;
  for(const ch of digits) {
    grid[r][c]=ch;
    if (!validPrefix(grid,r,c)) continue;
    let ok=true;
    for(let pr=0; pr<=r; pr++){
      for(let pc=0; pc<cols; pc++){
        const ch2=grid[pr][pc];
        if(ch2==='.') continue;
        const digit=parseInt(ch2,10);
        const count = countStarts(grid, pr, pc);
        if(count>digit) { ok=false; break; }
      }
      if(!ok) break;
    }
    if(!ok) continue;
    search(grid, pos+1);
    if(found) return;
  }
}
search(Array.from({length:rows},()=>Array(cols).fill('.')),0);
if(!found) console.log('NO VALID');
