import fs from 'fs';
import path from 'path';
import CryptoJS from 'crypto-js';

const DIST_DIR = path.join(process.cwd(), 'dist');
const SECRET_KEY = process.env.ENCRYPT_SECRET || '91720683';

console.log('🔒 正在檢查並加密受保護的 HTML 頁面...');

// 遞迴遍歷 dist 目錄
function walkDir(dir) {
  let results = [];
  if (!fs.existsSync(dir)) return results;
  const list = fs.readdirSync(dir);
  list.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    if (stat && stat.isDirectory()) {
      results = results.concat(walkDir(filePath));
    } else if (file.endsWith('.html')) {
      results.push(filePath);
    }
  });
  return results;
}

const htmlFiles = walkDir(DIST_DIR);

htmlFiles.forEach((file) => {
  const content = fs.readFileSync(file, 'utf8');
  // 如果檔案包含校內專用標記，則對主體內容進行 AES-256 加密
  if (content.includes('data-protected="true"')) {
    console.log(`🛡️ 正在加密: ${file}`);
    const ciphertext = CryptoJS.AES.encrypt(content, SECRET_KEY).toString();
    
    const wrapperHTML = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>受保護頁面 - 請輸入密鑰</title><script src="https://cdnjs.cloudflare.com/ajax/libs/crypto-js/4.2.0/crypto-js.min.js"></script></head>
<body style="background:#030712;color:#fff;display:flex;align-items:center;justify-content:center;min-height:100vh;font-family:sans-serif;">
  <div style="padding:2rem;background:#0f172a;border-radius:1rem;border:1px solid #38bdf8;text-align:center;">
    <h2>🔒 校內加密教材專區</h2>
    <p style="font-size:12px;color:#94a3b8;">請輸入存取密鑰解開此頁面：</p>
    <input type="password" id="pwd" style="padding:8px;border-radius:6px;border:1px solid #475569;background:#020617;color:#fff;margin-bottom:10px;">
    <br><button onclick="decrypt()" style="padding:8px 16px;background:#0284c7;color:#fff;border:none;border-radius:6px;cursor:pointer;">解密載入</button>
  </div>
  <script>
    const encrypted = "${ciphertext}";
    function decrypt() {
      const p = document.getElementById('pwd').value;
      try {
        const bytes = CryptoJS.AES.decrypt(encrypted, p);
        const original = bytes.toString(CryptoJS.enc.Utf8);
        if (original) { document.open(); document.write(original); document.close(); }
        else { alert("密碼錯誤！"); }
      } catch(e) { alert("密碼錯誤！"); }
    }
  </script>
</body>
</html>`;

    fs.writeFileSync(file, wrapperHTML, 'utf8');
  }
});

console.log('✅ 源碼加密流程已順利完成。');
