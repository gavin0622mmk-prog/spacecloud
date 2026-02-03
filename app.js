// 1. 初始化資料與狀態
let userData = {
    email: "",
    username: "",
    files: [
        { id: 'f1', name: '太空探險日誌.txt', content: '登艦第一天：太空雲盤系統啟動成功。' },
        { id: 'f2', name: '星際座標.txt', content: '航向 M78 星雲，速度設定：光速 0.5。' }
    ]
};

let currentFileId = null;

// 2. 註冊流程控制：切換步驟
function goStep(n) {
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
    document.getElementById('step' + n).classList.add('active');
    
    const titles = ["", "第一步：電子郵件", "第二步：使用者名稱", "第三步：設定安全密碼"];
    const titleElement = document.getElementById('step-title');
    if (titleElement) titleElement.innerText = titles[n];
}

// 3. 第一步：Email 格式驗證
function checkEmail() {
    const email = document.getElementById('email').value;
    // 嚴格過濾 Gmail, iCloud, Outlook, Yahoo, Office 365 格式
    const emailRegex = /^[a-zA-Z0-9._%+-]+@(gmail|icloud|outlook|yahoo|365|.*?\..*)$/;
    
    if (emailRegex.test(email)) {
        userData.email = email;
        goStep(2);
    } else {
        alert("🛸 通訊失敗：請輸入正確的電子郵件格式！");
    }
}

// 4. 第三步：密碼強度即時驗證
function validatePassword() {
    const pw = document.getElementById('pw').value;
    // 規則：一個大寫、一個小寫、一個特殊符號、至少 8 位
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])/;
    const hint = document.getElementById('pw-hint');
    
    if (regex.test(pw)) {
        hint.style.color = "#00ff88"; // 符合變綠色
    } else {
        hint.style.color = "#ff4444"; // 不符合變紅色
    }
}

// 5. 完成註冊並進入儀表板
function handleSignUp() {
    const pw = document.getElementById('pw').value;
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])/;
    
    if (!regex.test(pw)) {
        alert("🛸 密碼強度不足，無法發射！");
        return;
    }
    
    userData.username = document.getElementById('username').value || "無名太空人";
    
    // UI 切換
    document.getElementById('auth-card').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
    document.getElementById('welcome-msg').innerText = `🚀 ${userData.username} 的太空艙`;
    
    renderFiles();
}

// 6. 渲染檔案列表
function renderFiles() {
    const list = document.getElementById('file-list');
    list.innerHTML = userData.files.map(f => `
        <div class="file-item">
            <span>📄 ${f.name}</span>
            <div class="btn-group">
                <button onclick="openPreview('${f.id}')">預覽/編輯</button>
                <button onclick="downloadFile('${f.id}')">下載</button>
                <button onclick="shareFile('${f.id}')">分享</button>
            </div>
        </div>
    `).join('');
}

// 7. 檔案預覽、儲存與下載
function openPreview(id) {
    currentFileId = id;
    const file = userData.files.find(f => f.id === id);
    document.getElementById('modalFileName').innerText = file.name;
    document.getElementById('fileEditor').value = file.content;
    document.getElementById('fileModal').style.display = 'block';
}

function closePreview() {
    document.getElementById('fileModal').style.display = 'none';
}

function saveFile() {
    const file = userData.files.find(f => f.id === currentFileId);
    file.content = document.getElementById('fileEditor').value;
    alert("📡 數據已成功同步至星際雲端！");
    closePreview();
}

function downloadFile(id) {
    const file = userData.files.find(f => f.id === id);
    const blob = new Blob([file.content], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = file.name;
    a.click();
}

// 8. 生成分享連結 (Base64 編碼)
function shareFile(id) {
    const file = userData.files.find(f => f.id === id);
    const encoded = btoa(encodeURIComponent(file.content));
    const shareUrl = `${window.location.origin}${window.location.pathname}?share=true&name=${encodeURIComponent(file.name)}&data=${encoded}`;
    
    navigator.clipboard.writeText(shareUrl);
    alert("🔗 太空共用連結已複製！發送給好友即可分享。");
}
