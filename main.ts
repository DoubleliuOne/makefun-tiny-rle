f=require('fs');[n]=f.readdirSync(i='/input/');
f.writeFileSync('/output/'+n.replace(/in$/,'out'),(f.readFileSync(i+n)+'').replace(/.*\n/,'').replace(/([A-Z])\1*/g,m=>m.length+m[0]))