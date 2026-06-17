const { app, BrowserWindow } = require('electron')

function criarJanela() {
    const janela = new BrowserWindow({
        width: 1200,
        height: 800,
        autoHideMenuBar: true,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
        },
    })

    janela.loadFile("index.html")
}
app.whenReady().then(criarJanela)
  









    