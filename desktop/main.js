const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

// Mode portable : les données restent à côté du programme (clé USB possible)
const dossier = process.env.PORTABLE_EXECUTABLE_DIR ||
  (process.env.APPIMAGE ? path.dirname(process.env.APPIMAGE) : null);
if (dossier) app.setPath('userData', path.join(dossier, 'SuiviTemps-donnees'));

if (process.platform === 'linux') app.commandLine.appendSwitch('no-sandbox');

function creer() {
  const win = new BrowserWindow({
    width: 1000, height: 800, minWidth: 420, minHeight: 500,
    title: 'Suivi du temps',
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: { contextIsolation: true }
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
}

app.whenReady().then(creer);
app.on('window-all-closed', () => app.quit());
