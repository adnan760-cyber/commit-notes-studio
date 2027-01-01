function run(input,version='Unreleased',skip=false) {
  const label=version.trim()||'Unreleased';
  if(!/^[a-z0-9][a-z0-9.+_-]{0,63}$/i.test(label)) throw Error('Use a short version such as v1.2.0.');
  const categories={feat:'Added',fix:'Fixed',perf:'Performance',docs:'Documentation',
    refactor:'Maintenance',chore:'Maintenance',test:'Maintenance',build:'Maintenance',ci:'Maintenance',style:'Maintenance'};
  const groups=new Map(['Breaking changes',...new Set(Object.values(categories)),'Other'].map(k=>[k,[]]));
  let total=0, hidden=0;
  for(const raw of input.split(/\r?\n/)) {
    const text=raw.trim().replace(/^[a-f0-9]{7,40}\s+/i,'');
    if(!text) continue;
    const m=/^([a-z]+)(?:\(([^)]+)\))?(!)?:\s+(.+)$/i.exec(text);
    const type=m?.[1].toLowerCase();
    const group=m?.[3]?'Breaking changes':Object.hasOwn(categories,type)?categories[type]:'Other';
    if(skip && group==='Maintenance') {hidden++;continue;}
    const title=m ? (m[2]?m[2]+': ':'')+m[4] : text;
    groups.get(group).push('- '+title.replace(/[\\`*_\[\]<>~|&]/g,c=>'\\'+c));
    total++;
  }
  const lines=['# '+label];
  for(const [group,items] of groups) if(items.length) lines.push('','## '+group,'',...items);
  if(!input.trim()) throw Error('Paste at least one commit subject.');
  return {stats:[['Included',total],['Breaking',groups.get('Breaking changes').length],['Hidden',hidden]],
          output:lines.join('\n')+'\n'};
}
if(typeof module!=='undefined') module.exports={run};
