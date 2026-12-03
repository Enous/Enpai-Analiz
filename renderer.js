const { ipcRenderer } = require('electron');

const srcInput = document.getElementById('src-path');
const dstInput = document.getElementById('dst-path');
const fileList = document.getElementById('file-list');
const scanBtn = document.getElementById('scan-btn');
const processBtn = document.getElementById('process-btn');
const progressFill = document.getElementById('progress-fill');
const progressText = document.getElementById('progress-text');

let scannedFiles = [];
let scannedSource = '';
let busy = false;

function invalidateScan() {
    scannedFiles = [];
    scannedSource = '';
    processBtn.disabled = true;
    fileList.replaceChildren();
}

// Browse Source
document.getElementById('browse-src').addEventListener('click', async () => {
    const path = await ipcRenderer.invoke('select-dirs');
    if (path && !busy) {
        srcInput.value = path;
        invalidateScan();
    }
});
srcInput.addEventListener('input', invalidateScan);

// Browse Destination
document.getElementById('browse-dst').addEventListener('click', async () => {
    const path = await ipcRenderer.invoke('select-dirs');
    if (path && !busy) dstInput.value = path;
});

// Close
document.getElementById('close-btn').addEventListener('click', () => {
    ipcRenderer.send('close-app');
});

// Scan
scanBtn.addEventListener('click', async () => {
    const src = srcInput.value;
    if (!src) return alert('Lütfen kaynak klasörü seçin.');

    busy = true;
    invalidateScan();
    scanBtn.disabled = true;
    scanBtn.innerText = 'TANIYORUM...';
    
    try {
        const files = await ipcRenderer.invoke('scan-files', src);
        if (srcInput.value !== src) return;
        scannedFiles = files;
        scannedSource = src;
        renderFileList(files);
    } catch (error) {
        alert(`Klasör taranamadı: ${error.message}`);
    } finally {
        busy = false;
        scanBtn.disabled = false;
        scanBtn.innerText = 'DOSYALARI ANALİZ ET';
        processBtn.disabled = scannedFiles.length === 0;
    }
});

// Process
processBtn.addEventListener('click', async () => {
    const src = srcInput.value;
    const dst = dstInput.value;
    const op = document.querySelector('input[name="op"]:checked').value;

    if (!dst) return alert('Lütfen hedef klasörü seçin.');
    if (busy || !scannedFiles.length || src !== scannedSource) return;

    busy = true;
    processBtn.disabled = true;
    scanBtn.disabled = true;
    
    try {
        const { completed, failures } = await ipcRenderer.invoke('process-files', {
            files: scannedFiles, src, dst, op
        });
        const summary = `${completed} dosya işlendi. ${failures.length} dosya işlenemedi.`;
        alert([summary, ...failures.slice(0, 8)].join('\n'));
    } catch (error) {
        alert(`İşlem tamamlanamadı: ${error.message}`);
    } finally {
        invalidateScan();
        busy = false;
        scanBtn.disabled = false;
        progressFill.style.width = '0%';
        progressText.innerText = '0%';
    }
});

// Progress
ipcRenderer.on('progress', (event, val) => {
    const percent = Math.round(val * 100);
    progressFill.style.width = percent + '%';
    progressText.innerText = percent + '%';
});

function renderFileList(files) {
    fileList.innerHTML = '';
    if (files.length === 0) {
        fileList.innerHTML = '<div class="placeholder">Dosya bulunamadı.</div>';
        return;
    }

    files.forEach(file => {
        const item = document.createElement('div');
        item.className = 'file-item';
        
        const category = file.category;
        const color = getCategoryColor(category);

        item.innerHTML = `
            <div class="cat-pill" style="background: ${color}">${category}</div>
            <div class="file-details">
                <div class="file-name"></div>
                <div class="file-size"></div>
            </div>
        `;
        item.querySelector('.file-name').textContent = file.name;
        item.querySelector('.file-size').textContent = file.size;
        fileList.appendChild(item);
    });
}

function getCategoryColor(cat) {
    const COLORS = {
        "Kodlama": "#7F00FF",
        "Oyun": "#FF4444",
        "Arşiv": "#FFBB00",
        "Medya": "#00CCFF",
        "Belgeler": "#00FF66",
        "3D_Tasarım": "#FF00FF",
        "Diğer": "#888888"
    };
    return COLORS[cat] || "#888888";
}
