const {app, BrowserWindow} = require('electron');

function crearVentana(){
    const ventana = new BrowserWindow({
        width: 700,
        height: 500,
    });

    ventana.loadFile('index.html');
}

app.whenReady().then(crearVentana);