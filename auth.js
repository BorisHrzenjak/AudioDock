const fs=require('node:fs');
function validateCookies(file){
 const stat=fs.statSync(file);if(!stat.isFile()||stat.size>5*1024*1024)throw Error('Choose a Netscape cookies.txt file smaller than 5 MB.');
 const content=fs.readFileSync(file,'utf8');if(!/^# (?:Netscape HTTP Cookie File|HTTP Cookie File)/.test(content))throw Error('Use a Netscape-format cookies.txt export, not a JSON export.');
 const rows=content.split(/\r?\n/).filter(x=>x&&!x.startsWith('#')||x.startsWith('#HttpOnly_'));
 if(!rows.some(x=>{const fields=x.replace(/^#HttpOnly_/,'').split('\t');return fields.length===7&&/(^|\.)youtube\.com$/.test(fields[0])}))throw Error('This file contains no YouTube cookies. Export cookies while signed in to YouTube.');
 return file;
}
module.exports={validateCookies};
