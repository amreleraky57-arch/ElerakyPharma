import sharp from 'sharp';
sharp('public/og-source.svg').png().toFile('public/og.png').then(()=>console.log('Social image generated')).catch(e=>{console.error(e);process.exitCode=1;});

