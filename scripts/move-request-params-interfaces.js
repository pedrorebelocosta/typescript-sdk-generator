const fs = require('fs');
const apiDir = fs.readdirSync('./api');
apiDir.forEach((file) => {
    if (file.endsWith('.serviceInterface.ts')) {
        const fileNameWithoutExtension = file.split('.serviceInterface.ts')[0];
        fs.renameSync(`./api/${file}`, `./model/${fileNameWithoutExtension}.service.interface.ts`);
        console.log(`Moved ./api/${file} to ./model/${fileNameWithoutExtension}.service.interface.ts`);
    }
})
