
const { contextBridge, ipcRenderer } = require('electron');

console.log('Preload script loaded successfully');

contextBridge.exposeInMainWorld('electronAPI', {

    getPrinters: () => {
        return ipcRenderer.invoke('get-printers');
    },

    printReceipt: (printerName) => {
        return ipcRenderer.invoke('print-receipt', printerName);
    }

});
