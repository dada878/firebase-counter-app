# Firebase 設置指南

## 錯誤訊息解決：permission-denied

這個錯誤表示 Firestore 的安全規則還沒有設置。請按照以下步驟解決：

## 步驟 1：取得 Firebase Web 配置

1. 前往 [Firebase Console](https://console.firebase.google.com/)
2. 選擇你的專案 `personal-website-c8485`
3. 點擊左側的齒輪圖標 > 專案設置
4. 向下滾動到「你的應用」區塊
5. 如果沒有 Web 應用，點擊「新增應用」並選擇 Web (</> 圖標)
6. 複製配置中的：
   - `apiKey`
   - `appId`

## 步驟 2：更新 .env.local 文件

編輯 `.env.local` 文件，替換為你的實際值：

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=你的實際API金鑰
NEXT_PUBLIC_FIREBASE_APP_ID=你的實際APP_ID
```

## 步驟 3：設置 Firestore 資料庫

1. 在 Firebase Console 左側選單找到「Firestore Database」
2. 如果還沒建立，點擊「建立資料庫」
3. 選擇：
   - 位置：選擇離你最近的區域（例如：asia-east1）
   - 模式：選擇「測試模式」（30天內開放讀寫）

## 步驟 4：設置 Firestore 安全規則

1. 在 Firestore Database 頁面，點擊「規則」標籤
2. 將規則替換為以下內容：

### 開發環境（完全開放 - 僅供測試）
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

### 生產環境（需要驗證）
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /counters/{document} {
      // 所有人可讀取
      allow read: if true;
      // 限制寫入頻率（可選）
      allow write: if true;
    }
  }
}
```

3. 點擊「發布」按鈕

## 步驟 5：重新啟動應用

```bash
# 停止開發伺服器（Ctrl+C）
# 重新啟動
npm run dev
```

## 步驟 6：訪問應用

打開瀏覽器訪問：http://localhost:3002/counter

## 疑難排解

### 如果仍然出現權限錯誤：

1. 確認 Firestore Database 已經建立
2. 確認規則已經正確發布
3. 清除瀏覽器快取並重新載入
4. 確認 `.env.local` 中的配置正確

### 如果出現 API Key 錯誤：

1. 確認 API Key 已經啟用 Firestore API
2. 在 Firebase Console > 設定 > 一般 > Web API 金鑰 確認金鑰正確

## 注意事項

- **安全警告**：測試模式規則允許任何人讀寫資料，僅適合開發使用
- **生產環境**：部署前請設置適當的安全規則
- **配額限制**：免費方案有使用限制，請查看 [Firebase 價格](https://firebase.google.com/pricing)