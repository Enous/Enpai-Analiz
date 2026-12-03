const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs-extra');

function createWindow() {
    const win = new BrowserWindow({
        width: 1280,
        height: 950,
        minWidth: 480,
        minHeight: 420,
        frame: false,
        icon: path.join(__dirname, 'assets', 'icon.png'),
        backgroundColor: '#08080A',
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });

    win.loadFile('index.html');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});

// IPC Handlers
ipcMain.handle('select-dirs', async () => {
    const result = await dialog.showOpenDialog({
        properties: ['openDirectory']
    });
    return result.filePaths[0];
});

ipcMain.handle('scan-files', async (_event, srcPath) => {
    const files = await fs.readdir(srcPath);
    const results = [];
    for (const file of files) {
        const stats = await fs.lstat(path.join(srcPath, file));
        if (stats.isFile()) {
            results.push({
                name: file,
                size: (stats.size / (1024 * 1024)).toFixed(2) + ' MB',
                category: getCategory(path.extname(file).toLowerCase(), file)
            });
        }
    }
    return results;
});

ipcMain.handle('process-files', async (event, { files, src, dst, op }) => {
    const failures = [];
    let completed = 0;
    if (!['copy', 'move'].includes(op)) throw new Error('Geçersiz işlem.');
    const baseTargetDir = path.join(dst, 'Enpai-Dev Analiz');
    for (const file of files) {
        try {
            const name = file.name;
            if (!name || path.basename(name) !== name || name === '.' || name === '..') {
                throw new Error('Geçersiz dosya adı.');
            }
            const source = path.join(src, name);
            if (!(await fs.lstat(source)).isFile()) throw new Error('Kaynak artık normal bir dosya değil.');
            const category = getCategory(path.extname(name).toLowerCase(), name);
            const targetDir = path.join(baseTargetDir, category);
            await fs.ensureDir(targetDir);
            const target = path.join(targetDir, name);
            if (op === 'move') {
                await fs.move(source, target, { overwrite: false });
            } else {
                await fs.copyFile(source, target, fs.constants.COPYFILE_EXCL);
            }
            completed++;
        } catch (error) {
            const collision = error.code === 'EEXIST' || error.message === 'dest already exists.';
            failures.push(`${file.name}: ${collision ? 'Hedefte aynı adlı dosya var.' : error.message}`);
        }
        event.sender.send('progress', (completed + failures.length) / files.length);
    }
    return { completed, failures };
});

const CATEGORIES = {
    "Kodlama": [".py", ".js", ".cpp", ".h", ".java", ".html", ".css", ".ts", ".go", ".rs", ".php", ".sql", ".au3", ".ipynb", ".c", ".cs"],
    "Oyun": [".exe", ".msi", ".iso", ".pak", ".vpk", ".rpf", ".bin", ".dat"],
    "Arşiv": [".zip", ".rar", ".7z", ".tar", ".gz", ".bz2"],
    "Medya": [".jpg", ".jpeg", ".png", ".gif", ".jfif", ".mp4", ".mkv", ".mov", ".avi", ".mp3", ".wav", ".flac"],
    "Belgeler": [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".ppt", ".pptx", ".txt", ".md"],
    "3D_Tasarım": [".stl", ".obj", ".fbx", ".3ds", ".dae"]
};

function getCategory(ext, name) {
    for (const [cat, exts] of Object.entries(CATEGORIES)) {
        if (exts.includes(ext)) return cat;
    }
    const keywords = ["setup", "game", "crack", "repack", "fitgirl", "dodi", "steam", "launcher"];
    if (keywords.some(kw => name.toLowerCase().includes(kw))) return "Oyun";
    return "Diğer";
}

ipcMain.on('close-app', () => app.quit());
