const { app, BrowserWindow } = require('electron')
const path = require('path')

app.whenReady().then(() => {
  const win = new BrowserWindow({
    width: 480,
    height: 900,
    minWidth: 420,
    minHeight: 600,
    useContentSize: true,
    title: 'CieslarSpammer',
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: { nodeIntegration: true, contextIsolation: false }
  })
  win.setMenuBarVisibility(false)
  win.loadFile('index.html')
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
