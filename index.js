
const {
    app,
    BrowserWindow,
    ipcMain
} = require('electron');

const path = require('path');

function createWindow() {

    const mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        title: 'Printing Desktop App',

        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    console.log('Preload path:', path.join(__dirname, 'preload.js'));

    mainWindow.webContents.on('preload-error', (event, preloadPath, error) => {
        console.error('Preload error:', preloadPath, error);
    });

    mainWindow.loadURL('http://localhost:5173');
}

// Retrieve available printers
ipcMain.handle('get-printers', async (event) => {
    return await event.sender.getPrintersAsync();
});


// Print receipt
ipcMain.handle('print-receipt', async (event, printerName) => {

    return new Promise((resolve) => {

        const options = {
            silent: Boolean(printerName),
            printBackground: true
        };

        if (printerName) {
            options.deviceName = printerName;
        }

        event.sender.print(options, (success, failureReason) => {
            resolve({
                success,
                error: success ? null : failureReason
            });
        });

    });
});

app.whenReady().then(() => {
    console.log('Electron application is ready.');
    createWindow();
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});
