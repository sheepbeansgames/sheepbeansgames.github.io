const newsData = {
    // 預設語言 (zh)
    zh: {
        faq: [
            {
                category: "基本操作",
                questions: [
                    {
                        q: "「更換週期」和「效期」有什麼不同？",
                        a: "更換週期是你自己決定的汰換節奏，例如牙刷用三個月就換；效期是商品本身的保存期限，例如保養品的到期日。兩者可以同時設定，App 會分別提醒：週期到了顯示「已逾期」，效期過了顯示「已過期」。"
                    },
                    {
                        q: "同一樣東西囤了好幾份，要怎麼記？",
                        a: "在物品裡把庫存數量加上去就可以。你可以設定「安全備量」，庫存低於這個數字時 App 會提醒你補貨。如果多份會同時開來用（例如兩罐洗衣精一起用），1.9.0 之後可以讓每一份各自記錄狀態和效期。"
                    },
                    {
                        q: "桌面小工具怎麼加？",
                        a: "iOS：長按桌面空白處，點左上角「＋」，搜尋「該換了吧」後選擇尺寸加入。<br>Android：長按桌面空白處，選「小工具」，找到「該換了吧」拖到桌面。Android 使用者請更新到 1.9.0 以上，舊版有小工具偶發消失的問題。"
                    },
                    {
                        q: "這包吃完了，但我還不想拆下一包，怎麼記？",
                        a: "如果這個物品一次只記一份，並且是按週期提醒或只做紀錄，完成時可以選「只完成」。下一包會留在備品裡，等你真的拆開時，再按「開始使用」。"
                    },
                    {
                        q: "洗衣精還剩一些，我只倒了 100 mL，要怎麼記？",
                        a: "打開洗衣精的物品頁，點「補充」，填入這次倒進去的 100 mL。手上有好幾組備品時，也可以選這次先用哪一組。"
                    },
                    {
                        q: "家裡和公司各放一瓶葉黃素，吃的速度不一樣，怎麼記？",
                        a: "在同一個物品裡用「新地方」把兩瓶分開記。切到要設定的地方，點自動扣除設定，再選「這裡另外設」。例如公司每 7 天扣 5 顆，家裡每 7 天扣 2 顆。"
                    },
                    {
                        q: "我要新增日用品，每次都要重選分類嗎？",
                        a: "先切到收藏冊或庫存的「日用品」分頁，再按「＋」手動新增。表單會先幫你選好「日用品」，有需要也可以在儲存前改分類。"
                    }
                ]
            },
            {
                category: "同步與資料",
                questions: [
                    {
                        q: "換手機資料會不見嗎？",
                        a: "資料先存在這支手機。Lite 以上可用檔案匯出、匯入轉移資料。Plus 和 Pro 登入後也可開啟個人空間同步，換手機用同一個帳號登入即可接續。家庭空間會在同一家庭的成員裝置間更新。沒使用檔案轉移、個人同步或家庭空間時，資料只在這支手機上。"
                    },
                    {
                        q: "為什麼我找不到登入或同步的選項？",
                        a: "登入 Apple 或 Google 帳號後，Plus 和 Pro 都可在設定開啟個人空間同步。Lite 以上也能用檔案匯出、匯入把資料帶到新手機。加入別人建立的家庭不需要付費方案；建立家庭則需要 Pro，或 Plus 加購年繳家庭方案。"
                    },
                    {
                        q: "可以跟家人一起記嗎？",
                        a: "可以。建立家庭後邀請家人加入，物品、庫存和該換的日子會一起更新，補貨與更換紀錄也會留在家庭動態。建立家庭需要 Pro，或 Plus 加購年繳家庭方案；受邀加入的人不需要付費方案。"
                    },
                    {
                        q: "你們看得到我記錄的物品內容嗎？",
                        a: "物品名稱、照片和備註不會放進匿名統計。開啟個人同步或使用家庭時，相關內容會存到雲端，供你或家人接續使用。即使沒有開同步或使用家庭，只有在你同意並開始使用 AI 照片辨識時，所選照片才會傳送至 Cloudflare 處理。"
                    }
                ]
            },
            {
                category: "通知與提醒",
                questions: [
                    {
                        q: "收不到提醒通知怎麼辦？",
                        a: "先到系統設定確認「該換了吧」的通知權限有開啟。Android 使用者請更新到 1.9.0 以上，舊版有通知權限無法正常開啟的問題。若還是收不到，可以檢查系統的省電模式是否限制了 App 背景運作。"
                    }
                ]
            },
            {
                category: "購買與方案",
                questions: [
                    {
                        q: "各方案在換手機和同步上有什麼差異？",
                        a: "免費版可以使用核心功能，但物品數量、存放位置、分類等都有數量限制。Lite 以上可用檔案匯出、匯入換手機；Plus 和 Pro 登入後可開啟個人空間同步。建立家庭需要 Pro，或 Plus 加購年繳家庭方案；加入別人建立的家庭不需要付費方案。"
                    },
                    {
                        q: "換手機後怎麼恢復購買的方案？",
                        a: "用購買時的同一個 Apple ID／Google 帳號登入商店，再到 App 設定點「恢復購買」，即可恢復商店核發的方案權益，不必重新付費。這不會帶回物品資料。換機請使用個人同步或檔案匯出、匯入。"
                    }
                ]
            }
        ],
        announcements: [
            {
                date: "2026-12-08",
                tag: "新版本",
                version: "2.7.0",
                platforms: ["ios", "android"],
                title: "🗂️ 2.7.0：分類可以再細分，同款物品也分得清楚",
                content: "東西一多，分類底下可以再細分；同一款放在不同地方，加個副標就認得出來。<br><br>新功能<br>・子分類：分類底下可以再建子分類，各自挑顏色和圖示，篩選時直接選。<br>・副標：同一款放在不同房間或有不同型號時，加上副標就分得出來。可以從廠牌、型號、規格或位置一鍵帶入。<br>・購買網址：常在固定賣場或網拍回購的，把網址存起來，補貨時點一下就打開。<br><br>優化<br>・小工具外觀：可以選跟隨系統、淺色或深色。<br>・備品換新：優先扣同規格的，也可以先選要換哪一批。<br>・切換提醒方式：用量和週期互換時，備品數量會一起換算。<br>・清單：有填副標才顯示，版面更精簡；分享帶入的商品名稱和價格也更準確。"
            },
            {
                date: "2026-11-27",
                tag: "新版本",
                version: "2.6.0",
                platforms: ["ios", "android"],
                title: "💳 2.6.0：方案調整，還有 AI 拍照辨識（Beta）",
                content: "方案做了調整，照自己的使用情境選就好。已經買過或訂閱的，權益都不變。<br><br>方案調整<br>・Lite：東西不多，自己一個人用。<br>・Plus：東西多，想在不同裝置同步。想跟家人一起用，也能加上家庭功能。<br>・Pro：想要全部功能，跟家人一起管。<br><br>新功能<br>・AI 拍照辨識（Beta）：拍一張照片，一次加好幾樣東西。實驗中，次數和效果會隨時調整。<br>・同一樣東西放不同地方：每個地方各自設定自動扣除速度。<br>・收藏冊：依期限分區，快到期的排前面。<br>・搜尋商品：在購物清單上網找商品圖，點一下就帶進來。<br>・從其他 App 分享：在購物網站按「分享」，直接加進購物清單。<br>・資料匯出與匯入：付費方案可以存成檔案，換手機再匯入。<br><br>優化<br>・物況：標題下會顯示其他空間還有幾件要處理，點一下就切過去。<br>・購物清單：建立物品時，直接建到那一列的空間。<br>・提升同步與穩定性。"
            },
            {
                date: "2026-11-15",
                tag: "新版本",
                version: "2.5.0",
                platforms: ["ios", "android"],
                title: "✍️ 2.5.0：記用量更順手",
                content: "優化<br>・常用的用量可以固定：第一次記的時候勾「下次跟這次一樣」，之後點一下就記好。<br>・用量記錯了：刪掉最新一筆紀錄時，可以選擇把數量加回去。週期物品刪掉最新的完成紀錄，日期和備品也會回到原本的。<br>・優化同步流程。"
            },
            {
                date: "2026-11-05",
                tag: "新版本",
                version: "2.4.0",
                platforms: ["ios", "android"],
                title: "📱 2.4.0：不用打開 App，也能看到該換的東西",
                content: "這次把常用的入口放到 App 外面，鎖定畫面、控制中心、長按圖示，都能直接看到或打開。<br><br>新功能<br>・鎖定畫面小工具（iOS）：不用解鎖，就能看到該換的東西。<br>・控制中心（iOS）：加入購物清單，一按就開。<br>・長按 App 圖示：可以直接進購物清單、今天要處理，或新增物品。<br><br>優化<br>・桌面小工具：可以一次看到所有空間的物品。<br>・用量物品：不知道實際用了多少，也可以改記使用次數。<br>・預設物品：已經先依週期、用量、僅記錄分好類，也能照自己的需求調整。<br>・通知：同一天要處理的事情比較多時，會合併成一則提醒。"
            },
            {
                date: "2026-10-28",
                tag: "新功能",
                version: "2.3.0",
                platforms: ["ios", "android"],
                title: "📲 2.3.0：平板也能用了",
                content: "新功能<br>・支援 iPad 與 iPhone Duo；Android 也支援平板。<br><br>優化<br>・更新系統元件，提升穩定性。"
            },
            {
                "date": "2026-10-21",
                "tag": "重大更新",
                "version": "2.2.0",
                "platforms": [
                    "ios",
                    "android"
                ],
                "title": "《該換了吧》2.2.0，把「用東西」這件事記得更完整。",
                "content": "以前，東西用完就換一個，備品還剩幾個、買的是哪種大小、在哪裡買的，常常只能靠自己記。<br>現在，補了多少、換上哪一批、在哪買、花了多少，都會留下來。<br><br>一串衛生紙買回家，拆一包放廁所、一包放客廳，哪邊用完了再從備品拿，打開就看得到。<br><br>新功能<br>・第一次用也不怕：新增互動教學，跟著點一遍就知道怎麼用。<br>・用完換新更直覺：補充和換新分開記，換新時可以選要換上哪一批備品。<br>・在哪買、花多少：購買地點和金額都能記下來，之後回頭查也方便。<br>・用得快不快：使用紀錄可以看到這個月用了多少、花了多少。<br>・同樣東西不同大小：備品可以設定規格，大包小包分得清楚。<br><br>優化<br>・用量操作：記用了、補進來、從備品拿，步驟更少也更清楚。<br>・新增物品：欄位分成必填和選填，填起來更輕鬆。<br>・物品照片：可以保留原圖，不去背。<br><br>修正<br>・提升同步與系統穩定性。",
                "images": [
                    {
                        "src": "assets/screenshots/zh-TW/16_item_form.png",
                        "caption": "新增物品：必填、提醒與選填分區，需要時再補細節。"
                    },
                    {
                        "src": "assets/screenshots/zh-TW/57_spec_layers.png",
                        "caption": "備品規格：大包小包分開記。"
                    },
                    {
                        "src": "assets/screenshots/zh-TW/58_purchase_compare.png",
                        "caption": "購買紀錄：留下在哪買、花多少。"
                    },
                    {
                        "src": "assets/screenshots/zh-TW/59_advanced_review.png",
                        "caption": "更換回顧：查看哪些物品常晚換，以及每次更換的準時情況。"
                    },
                    {
                        "src": "assets/screenshots/zh-TW/60_advanced_spend.png",
                        "caption": "購買花費：回頭查看花費。"
                    }
                ]
            },
            {
                date: "2026-09-07",
                tag: "重大更新",
                version: "2.0.0",
                platforms: ["ios", "android"],
                title: "🏠 2.0.0：從一個人記，變成一家人一起記",
                content: "以前，家裡的東西是自己記、自己換、自己補。現在，建立家庭、把家人邀請進來，哪些快用完、哪些該換了，打開就能看到。<br>誰補了貨、誰換了東西，會留在家庭動態裡。<br><br>新功能：<br>・個人空間自動同步：Pro 帳號可開啟，不再需要自己手動備份還原<br>・這個位置放了什麼：管理頁的存放位置可以直接查看裡面的物品<br>・物品可以留下使用照片：每件最多三張，點一下就能放大看",
                images: [
                    { src: "assets/screenshots/zh-TW/34_family_spaces_list.png", caption: "家庭空間：建立家庭、把家人邀請進來。" },
                    { src: "assets/screenshots/zh-TW/36_family_activity.png", caption: "家庭動態：誰補了貨、誰換了東西。" },
                    { src: "assets/screenshots/zh-TW/53_item_record_photos.png", caption: "使用照片：每件最多三張，點一下就能放大看。" }
                ]
            },
            {
                date: "2026-07-27",
                tag: "新版本",
                version: "1.10.0",
                platforms: ["ios", "android"],
                title: "🗂️ 1.10.0：個人空間上線，畫面體驗全面優化",
                content: "✨ 個人空間：可以依使用情境或場所把物品分開管理，每個空間各自獨立，讓物品管理可以更清楚<br><br>優化：<br>・畫面與文字：調整物品縮圖、庫存頁的卡片與標籤，部分用字也改得更加貼切<br><br>修正：<br>・有效期限與提醒：物品的有效期限會正常顯示在物況頁，設定的提醒天數也一致套用在畫面與通知"
            },
            {
                date: "2026-07-21",
                tag: "新功能",
                version: "1.9.3",
                platforms: ["ios", "android"],
                title: "🎨 1.9.3：庫存排序與貼紙外觀客製化",
                content: "這次更新聚焦在庫存整理與貼紙客製化：<br><br>✨ 排序功能：庫存可依緊急程度、用量、名稱或時間排序；收藏冊能拖曳調整順序<br>✨ 物品外觀：可加上底色；自製貼紙能重新調整線框顏色、旋轉與大小<br>✨ 新增物品：建立時可選用預設物品圖片當照片<br><br>優化：庫存有效日期在編輯物品時也能設定；小縮圖在多個頁面顯示更一致，貼紙不再被裁切。<br><br>修正：使用紀錄調整用量的操作問題，以及庫存依使用天數排序時的計算方式。"
            },
            {
                date: "2026-07-16",
                tag: "優化",
                version: "1.9.1",
                platforms: ["ios", "android"],
                title: "🔧 1.9.1：分類圖示更多選擇，修正編輯物品與庫存單位問題",
                content: "優化：<br>・分類圖示新增更多圖示與顏色選項<br>・App 鎖定：辨識功能關閉時，會引導你前往設定開啟<br><br>修正：<br>・編輯物品時，沒有圖片的情況下選圖入口不會再消失<br>・庫存單位未設定時保持空白，不再誤顯示成預設單位"
            },
            {
                date: "2026-07-11",
                tag: "新版本",
                version: "1.9.0",
                platforms: ["ios", "android"],
                title: "🚀 1.9.0 正式推出：批次庫存效期、自訂欄位與更聰明的多份使用管理",
                content: "這次 1.9.0 帶來更貼近日常使用情境的功能升級！<br><br>✨ 批次庫存效期：不同批次的備品可各自設定效期<br>✨ 開封後保質期：設定開封後可用天數，效期隨之計算<br>✨ 多份同時使用：並列顯示各份的狀態和效期<br>✨ 自訂欄位：可以為物品加上更多自訂描述<br>✨ 語言切換：App 內可指定顯示語言<br>✨ 提醒設定：自訂效期提醒的提前天數，Pro 用戶可個別設定<br>✨ 用量物品重新設計：現在把使用量跟備品數量分開算，備品用完才會自動換上新的一份<br>✨ 調整使用時間：用量物品紀錄時可以調整使用時間<br>✨ 介面優化：畫面更簡潔，狀態一眼就懂<br><br>此外也包含多項細節優化，提升整體穩定性。",
                images: [
                    { src: "assets/news/1.9.0/zh-TW/item-detail-full-info.webp", caption: "有效期限與開封保質期：目前物品的使用期限與 PAO 都會分別提醒，剩餘天數一眼看懂。" },
                    { src: "assets/news/1.9.0/zh-TW/item-detail-custom-fields.webp", caption: "完整資訊：完整手機畫面保留產品名、廠牌、型號、專用耗材型號、序號與購買通路等細節。" },
                    { src: "assets/news/1.9.0/zh-TW/language-menu-open.webp", caption: "自訂語言：在設定中直接選擇跟隨系統、繁中、English、日本語或 한국어。" }
                ]
            },
            {
                date: "2026-06-15",
                tag: "公告",
                title: "✨ 歡迎使用「該換了吧」",
                content: "感謝你下載並使用我們的 App！我們持續在改善使用體驗，如有任何建議歡迎隨時回饋。"
            }
        ],
        roadmap: [
            {
                statusCode: "done",
                status: "已完成",
                items: [
                    "2.7.0：分類底下可以再建子分類，篩選時直接選。",
                    "2.7.0：同款物品可以加副標，從廠牌、型號、規格或位置一鍵帶入。",
                    "2.7.0：可以存購買網址，補貨時一點就打開。",
                    "2.6.0：AI 拍照辨識（Beta）：拍一張照片，一次加好幾樣東西。",
                    "2.6.0：同一樣東西放不同地方，可以各自設定自動扣除速度。",
                    "2.6.0：收藏冊依期限分區，快到期的排前面。",
                    "2.6.0：在購物清單上網找商品圖，點一下就帶進來。",
                    "2.6.0：在購物網站按「分享」，直接加進購物清單。",
                    "2.6.0：付費方案可以把資料匯出成檔案，換手機再匯入。",
                    "2.5.0：可以固定常用的用量，之後記錄只要點一下就好。",
                    "2.5.0：刪掉最新一筆紀錄時，可以選擇把數量和日期還原。",
                    "2.4.0：鎖定畫面小工具（iOS）：不用解鎖，就能看到該換的東西。",
                    "2.4.0：控制中心（iOS）：加入購物清單，一按就開。",
                    "2.4.0：長按 App 圖示：可以直接進購物清單、今天要處理，或新增物品。",
                    "2.3.0：支援 iPad 與 iPhone Duo；Android 也支援平板。",
                    "2.2.0：第一次用也不怕：新增互動教學，跟著點一遍就知道怎麼用。",
                    "2.2.0：用完換新更直覺：補充和換新分開記，換新時可以選要換上哪一批備品。",
                    "2.2.0：在哪買、花多少：購買地點和金額都能記下來，之後回頭查也方便。",
                    "2.2.0：用得快不快：使用紀錄可以看到這個月用了多少、花了多少。",
                    "2.2.0：同樣東西不同大小：備品可以設定規格，大包小包分得清楚。",
                    "家庭空間：建立家庭、邀請家人，一起看該換該補；動態會留下是誰做的",
                    "個人空間自動同步：Pro 可開啟，換手機也能接續",
                    "存放位置可直接查看裡面的物品",
                    "物品可留下使用照片（每件最多三張）",
                    "個人空間：依使用情境或場所把物品分開管理",
                    "支援管理有效期限與開封保質期 (PAO)",
                    "用量物品紀錄時可以調整使用時間",
                    "App 內可直接切換顯示語言"
                ]
            }
        ],
        bugs: [
            { statusCode: "done", status: "已修復", text: "修復物況頁面中到期提醒的顯示異常問題，設定的提醒天數也一致套用在畫面與通知", version: "1.10.0", platforms: ["ios", "android"] },
            { statusCode: "done", status: "已修復", text: "修復桌面小工具部分物品資訊顯示不穩定的問題", version: "1.9.2", platforms: ["android"] },
            { statusCode: "done", status: "已修復", text: "建立物品時若未設定圖片，後續編輯無法加入", version: "1.9.1", platforms: ["ios", "android"] },
            { statusCode: "done", status: "已修復", text: "修復分類標籤無法調整的問題", version: "1.9.0", platforms: ["ios", "android"] },
            { statusCode: "done", status: "已修復", text: "修復繁體中文語系 (zh-Hant) 偶發顯示英文的問題", version: "1.9.0", platforms: ["ios", "android"] },
            { statusCode: "done", status: "已修復", text: "修復單位重複判斷的錯誤", version: "1.9.0", platforms: ["ios", "android"] },
            { statusCode: "done", status: "已修復", text: "修復 Android 桌面小工具設定後偶爾消失的問題", version: "1.8.1", platforms: ["android"] },
            { statusCode: "done", status: "已修復", text: "修復 Android 版本通知權限無法正常開啟，以及無法收到推播提醒的問題", version: "1.8.1", platforms: ["android"] }
        ]
    },
    // 英文 (en)
    en: {
        faq: [
            {
                category: "Getting Started",
                questions: [
                    {
                        q: "What's the difference between the replacement cycle and the expiry date?",
                        a: "The replacement cycle is a rhythm you set yourself — for example, swapping your toothbrush every three months. The expiry date is the product's own shelf life, like a skincare product's best-before date. You can set both, and the app reminds you about each separately."
                    },
                    {
                        q: "How do I track multiples of the same item?",
                        a: "Just add them to the item's stock count. You can set a safety stock level, and the app will remind you to restock when you fall below it. If you use several at the same time (say, two bottles of detergent), from 1.9.0 each one can track its own status and expiry."
                    },
                    {
                        q: "How do I add the home screen widget?",
                        a: "iOS: long-press an empty spot on the home screen, tap \"+\" in the top corner, search for \"Swap It.\" and pick a size.<br>Android: long-press the home screen, choose Widgets, and drag \"Swap It.\" onto the screen. On Android, please update to 1.9.0 or later — older versions had an issue where the widget could disappear."
                    },
                    {
                        q: "I finished this pack, but I'm not ready to open the next one. How do I log that?",
                        a: "If you track one pack at a time and use cycle reminders or just keep a record, choose “Finish only” when you're done. Your next pack stays in stock. Tap “Start using” when you actually open it."
                    },
                    {
                        q: "There's still some laundry detergent left. How do I log a 100 mL top-up?",
                        a: "Open the detergent's item page, tap “Refill,” and enter the 100 mL you added. If you have several batches in stock, you can choose which one to use first."
                    },
                    {
                        q: "I keep a bottle of lutein at home and another at work. Can I track them at different rates?",
                        a: "Use “New place” on the same item to track the two bottles separately. Switch to the place you want to adjust, tap its auto-deduction setting, then choose “Set separately here.” For example, deduct 5 capsules every 7 days at work and 2 every 7 days at home."
                    },
                    {
                        q: "Do I have to pick a category every time I add a household item?",
                        a: "Open the Household Items category in Collection or Inventory, then tap “+” to add the item manually. The form will have Household Items selected. You can change it before saving."
                    }
                ]
            },
            {
                category: "Sync & Data",
                questions: [
                    {
                        q: "Will I lose my data when I switch phones?",
                        a: "Your data starts on this phone. Lite and above can move it with file export and import. Plus and Pro users can also sign in and turn on Personal Space sync, then sign in with the same account on the new phone. Family spaces stay in sync for everyone in the family. Without file transfer, personal sync, or a family space, data stays only on this phone."
                    },
                    {
                        q: "Why can't I find sign-in or sync?",
                        a: "After signing in with Apple or Google, Plus and Pro users can turn on Personal Space sync in Settings. Lite and above can transfer data to a new phone with file export and import. You do not need a paid plan to join a family someone else created. Creating a family requires Pro or Plus with the annual family add-on."
                    },
                    {
                        q: "Can we keep track together as a family?",
                        a: "Yes. Create a family and invite people in to keep items, stock, and due dates updated together. Restocking and replacement activity is recorded too. Creating a family requires Pro or Plus with the annual family add-on. Invited members do not need a paid plan."
                    },
                    {
                        q: "Can you see what I record in the app?",
                        a: "Item names, photos, and notes are not included in anonymous statistics. When you turn on personal sync or use a family, related content is stored in the cloud so you or your family can keep using it. Even with sync off and no family, the photo you select is sent to Cloudflare only when you consent to and start AI photo recognition."
                    }
                ]
            },
            {
                category: "Notifications & Reminders",
                questions: [
                    {
                        q: "I'm not getting reminder notifications — what should I check?",
                        a: "First, make sure notifications are enabled for Swap It. in system settings. On Android, update to 1.9.0 or later — older versions had a bug where notification permission couldn't be enabled. If it still doesn't work, check whether battery saver is restricting the app in the background."
                    }
                ]
            },
            {
                category: "Purchases & Plans",
                questions: [
                    {
                        q: "How do the plans differ for moving data and syncing?",
                        a: "The free plan covers core features, with limits on items, storage locations, categories, and more. Lite and above can transfer data to a new phone with file export and import. Plus and Pro users can sign in and turn on Personal Space sync. Creating a family requires Pro or Plus with the annual family add-on. Joining a family someone else created does not require a paid plan."
                    },
                    {
                        q: "How do I restore my purchased plan on a new phone?",
                        a: "Sign in to the store with the same Apple ID / Google account used for purchase, then tap \"Restore Purchases\" in the app's settings to restore the plan entitlement. This does not restore item data. Use Personal Space sync or file export and import to move it. You do not need to pay again."
                    }
                ]
            }
        ],
        announcements: [
            {
                date: "2026-12-08",
                tag: "New Version",
                version: "2.7.0",
                platforms: ["ios", "android"],
                title: "🗂️ 2.7.0: Subcategories, plus subtitles for lookalike items",
                content: "When things pile up, you can split a category further. Same item in different places? Add a subtitle and you'll tell them apart.<br><br>New<br>・Subcategories: create subcategories under a category, each with its own color and icon, and pick them right from filters.<br>・Subtitles: when the same item sits in different rooms or comes in different models, add a subtitle to tell them apart. Fill it in with one tap from brand, model, spec, or location.<br>・Purchase links: if you reorder from the same store or online shop, save the link and open it with one tap when restocking.<br><br>Improvements<br>・Widget appearance: choose System, Light, or Dark.<br>・Swapping spares: uses the same spec first, or pick which batch to open next.<br>・Switching reminder modes: spare counts convert too when you switch between usage and cycle.<br>・Lists: subtitles only show when filled in, for a cleaner layout. Shared product names and prices also carry over more accurately."
            },
            {
                date: "2026-11-27",
                tag: "New Version",
                version: "2.6.0",
                platforms: ["ios", "android"],
                title: "💳 2.6.0: Plan changes, plus AI Scan (Beta)",
                content: "Plans have changed. Just pick the one that fits how you use the app. Anything you've already bought or subscribed to stays the same.<br><br>Plan changes<br>・Lite: a few things, just for you.<br>・Plus: lots of things, synced across your devices. Want to share with family? You can add the family feature too.<br>・Pro: every feature, managed together with your family.<br><br>New<br>・AI Scan (Beta): take one photo and add several items at once. Still experimental, so limits and quality may change.<br>・Same item in different places: set a separate auto-deduct rate for each place.<br>・Collection: grouped by deadline, items due soon come first.<br>・Product search: find product images from your shopping list and bring one in with a tap.<br>・Share from other apps: tap “Share” on a shopping site to add it to your shopping list.<br>・Export & import: paid plans can save data to a file and import it on a new phone.<br><br>Improvements<br>・Status: the header shows how many items need attention in other spaces. Tap to switch.<br>・Shopping list: new items go straight into that row's space.<br>・Improved syncing and stability."
            },
            {
                date: "2026-11-15",
                tag: "New Version",
                version: "2.5.0",
                platforms: ["ios", "android"],
                title: "✍️ 2.5.0: Logging usage is now easier",
                content: "Improvements<br>・Save your usual amount: tick “Same next time” the first time you log it, then record it with one tap after that.<br>・Logged by mistake: when you delete the latest record, you can choose to put the amount back. For cycle items, deleting the latest completion also restores the dates and spares.<br>・Improved syncing."
            },
            {
                date: "2026-11-05",
                tag: "New Version",
                version: "2.4.0",
                platforms: ["ios", "android"],
                title: "📱 2.4.0: See what needs replacing without opening the app",
                content: "This update brings your most-used shortcuts outside the app — on the Lock Screen, in Control Center, and on the app icon.<br><br>New<br>・Lock Screen widgets (iOS): see what needs replacing without unlocking.<br>・Control Center (iOS): open your shopping list with one tap.<br>・Long-press the app icon: jump straight to Shopping list, Today, or Add item.<br><br>Improvements<br>・Home Screen widgets: see items from all your spaces at once.<br>・Usage items: if you don't know the exact amount used, you can log the number of uses instead.<br>・Default items: now pre-sorted into Cycle, Usage, and Log only, and you can still adjust them as you like.<br>・Notifications: when several things are due on the same day, they're combined into one reminder."
            },
            {
                date: "2026-10-28",
                tag: "New Feature",
                version: "2.3.0",
                platforms: ["ios", "android"],
                title: "📲 2.3.0: Now on tablets",
                content: "New<br>・Now supports iPad and iPhone Duo, and tablets on Android.<br><br>Improvements<br>・Updated system components for better stability."
            },
            {
                "date": "2026-10-21",
                "tag": "Major Update",
                "version": "2.2.0",
                "platforms": [
                    "ios",
                    "android"
                ],
                "title": "Swap It. 2.2.0: keeping a fuller record of how you use things.",
                "content": "Before, when something ran out you just replaced it — how many spares were left, which size you bought, and where you got it were all things you had to remember yourself.<br>Now, how much you topped up, which batch you swapped in, where you bought it, and what it cost are all kept.<br><br>Bring home a pack of tissues, put one box in the bathroom and one in the living room, and when either runs out, take another from your spares. It's all there when you open the app.<br><br>New<br>・Easy from the very first time: a new interactive tutorial walks you through it step by step.<br>・Replacing feels more natural: top-ups and replacements are logged separately, and you can choose which spare batch to swap in.<br>・Where you bought it and what it cost: log the purchase place and price, so it's easy to look back later.<br>・How fast things go: Usage records show how much you used and spent this month.<br>・Same item, different sizes: set sizes for your spares, so big packs and small packs stay apart.<br><br>Improvements<br>・Usage actions: Used, Topped up, and Take from spares now take fewer steps and read more clearly.<br>・Add item: fields are split into required and optional, so it's easier to fill in.<br>・Item photos: keep the original photo without cutting out the background.<br><br>Fixes<br>・Improved sync and overall stability.",
                "images": [
                    {
                        "src": "assets/screenshots/en/16_item_form.png",
                        "caption": "Add item: required fields, reminder settings, and optional details are grouped clearly."
                    },
                    {
                        "src": "assets/screenshots/en/57_spec_layers.png",
                        "caption": "Spare sizes: keep different pack sizes apart."
                    },
                    {
                        "src": "assets/screenshots/en/58_purchase_compare.png",
                        "caption": "Purchase records: keep the store and amount paid."
                    },
                    {
                        "src": "assets/screenshots/en/59_advanced_review.png",
                        "caption": "Replacement review: see which items are often replaced late and the timing of each replacement."
                    },
                    {
                        "src": "assets/screenshots/en/60_advanced_spend.png",
                        "caption": "Purchase spending: look back at what you spent."
                    }
                ]
            },
            {
                date: "2026-09-07",
                tag: "Major Update",
                version: "2.0.0",
                platforms: ["ios", "android"],
                title: "🏠 2.0.0: From keeping track on your own, to keeping track together",
                content: "You used to track household items alone. Now create a family, invite people in, and see what's running low or due. Who restocked and who replaced something stays in Family Activity.<br><br>New:<br>・Personal Space auto-sync: for Pro, so you no longer need to back up and restore by hand<br>・See what's in a storage spot: open a location in Management to view the items there<br>・Keep photos with an item: up to three per item, tap to view larger",
                images: [
                    { src: "assets/screenshots/en/34_family_spaces_list.png", caption: "Family spaces: create a family and invite people in." },
                    { src: "assets/screenshots/en/36_family_activity.png", caption: "Family Activity: who restocked and who replaced something." },
                    { src: "assets/screenshots/en/53_item_record_photos.png", caption: "Item photos: up to three per item, tap to enlarge." }
                ]
            },
            {
                date: "2026-07-27",
                tag: "New Version",
                version: "1.10.0",
                platforms: ["ios", "android"],
                title: "🗂️ 1.10.0: Personal Spaces Have Arrived, Plus Display Refinements",
                content: "✨ Personal Spaces: separate items by where or how you use them, with each space kept independent so everything is easier to keep track of<br><br>Improvements:<br>・Display & wording: refined item thumbnails, inventory cards and labels, with wording that fits better<br><br>Fixes:<br>・Expiry dates & reminders: expiry dates now show properly under Alerts, and your reminder days apply consistently to both the app and notifications"
            },
            {
                date: "2026-07-21",
                tag: "New Feature",
                version: "1.9.3",
                platforms: ["ios", "android"],
                title: "🎨 1.9.3: Inventory Sorting and Custom Sticker Looks",
                content: "This update focuses on organizing your inventory and customizing stickers:<br><br>✨ Sorting: sort inventory by urgency, usage, name, or time added; drag to reorder in the collection<br>✨ Item appearance: add a backdrop color; adjust custom stickers' edge color, rotation, and size<br>✨ Add item: choose a default item's image as the photo when creating<br><br>Improvements: stock expiry date is now also settable when editing an item; thumbnails are more consistent across pages, and stickers no longer get cropped.<br><br>Fixes: fixed an issue with adjusting usage amounts, and the calculation used when sorting inventory by days in use."
            },
            {
                date: "2026-07-16",
                tag: "Improvements",
                version: "1.9.1",
                platforms: ["ios", "android"],
                title: "🔧 1.9.1: More Category Icons, Fixes for Editing Items and Inventory Units",
                content: "Improvements:<br>・More category icon and color options<br>・App lock now guides you to Settings when biometric authentication is turned off<br><br>Fixes:<br>・Editing items: the photo picker no longer disappears when an item has no photo yet<br>・Inventory unit: left blank when not set, instead of showing a default unit"
            },
            {
                date: "2026-07-11",
                tag: "New Version",
                version: "1.9.0",
                platforms: ["ios", "android"],
                title: "🚀 1.9.0 Is Here: Batch Expiry, Custom Fields, and Smarter Multi-Instance Usage",
                content: "1.9.0 brings feature upgrades that fit your everyday routine!<br><br>✨ Batch Expiry: set an expiry date for each stock batch<br>✨ Period After Opening: expiry follows the date you open it<br>✨ Multiple In Use: see each one's status and expiry side by side<br>✨ Custom Fields: add your own details to items<br>✨ Language Switch: choose the app language in Settings<br>✨ Reminders: set days ahead to be reminded (Pro can set per item)<br>✨ Usage Items Redesigned: usage amount and spare stock are now tracked separately, with a new spare swapped in once the current one runs out<br>✨ Adjust Usage Time: you can adjust the usage time when logging usage items<br>✨ UI Upgrade: cleaner screens, status at a glance<br><br>We've also improved overall stability for a smoother experience.",
                images: [
                    { src: "assets/news/1.9.0/en/item-detail-full-info.webp", caption: "Expiry & Period After Opening: Track the item's expiry and PAO separately, with the days remaining clearly shown for each." },
                    { src: "assets/news/1.9.0/en/item-detail-custom-fields.webp", caption: "Complete Details: The full phone view keeps product name, brand, model, consumable model, serial number, and purchase channel close at hand." },
                    { src: "assets/news/1.9.0/en/language-menu-open.webp", caption: "Language Preferences: Choose Follow System, Traditional Chinese, English, Japanese, or Korean directly in Settings." }
                ]
            },
            {
                date: "2026-06-15",
                tag: "Notice",
                title: "✨ Welcome to Swap It.",
                content: "Thank you for downloading our app! We're constantly improving the experience — feedback is always welcome."
            }
        ],
        roadmap: [
            {
                statusCode: "done",
                status: "Done",
                items: [
                    "2.7.0: Create subcategories under a category and pick them right from filters.",
                    "2.7.0: Add a subtitle to lookalike items, filled in with one tap from brand, model, spec, or location.",
                    "2.7.0: Save a purchase link and open it with one tap when restocking.",
                    "2.6.0: AI Scan (Beta): take one photo and add several items at once.",
                    "2.6.0: Same item in different places: set a separate auto-deduct rate for each place.",
                    "2.6.0: Collection is grouped by deadline, with items due soon first.",
                    "2.6.0: Find product images from your shopping list and bring one in with a tap.",
                    "2.6.0: Tap “Share” on a shopping site to add it to your shopping list.",
                    "2.6.0: Paid plans can export data to a file and import it on a new phone.",
                    "2.5.0: Save your usual amount and log it with one tap.",
                    "2.5.0: When you delete the latest record, you can restore the amount and dates.",
                    "2.4.0: Lock Screen widgets (iOS): see what needs replacing without unlocking.",
                    "2.4.0: Control Center (iOS): open your shopping list with one tap.",
                    "2.4.0: Long-press the app icon: jump straight to Shopping list, Today, or Add item.",
                    "2.3.0: Now supports iPad and iPhone Duo, and tablets on Android.",
                    "2.2.0: Easy from the very first time: a new interactive tutorial walks you through it step by step.",
                    "2.2.0: Replacing feels more natural: top-ups and replacements are logged separately, and you can choose which spare batch to swap in.",
                    "2.2.0: Where you bought it and what it cost: log the purchase place and price, so it's easy to look back later.",
                    "2.2.0: How fast things go: Usage records show how much you used and spent this month.",
                    "2.2.0: Same item, different sizes: set sizes for your spares, so big packs and small packs stay apart.",
                    "Family spaces: create a family, invite people in, and keep track together; Family Activity shows who did what",
                    "Personal Space auto-sync: available on Pro, so your data can follow you to another phone",
                    "See what's in a storage spot from Management",
                    "Keep up to three photos with an item",
                    "Personal Spaces: separate items by where or how you use them",
                    "Support for Expiry Date and Period After Opening (PAO)",
                    "Adjust usage time when logging usage items",
                    "In-app language switch settings"
                ]
            }
        ],
        bugs: [
            { statusCode: "done", status: "Fixed", text: "Fixed the display issue for expiration alerts on the Status page; reminder days now apply consistently across the app and notifications", version: "1.10.0", platforms: ["ios", "android"] },
            { statusCode: "done", status: "Fixed", text: "Fixed an issue where some item information displayed unreliably in the home screen widget", version: "1.9.2", platforms: ["android"] },
            { statusCode: "done", status: "Fixed", text: "Unable to add an image via edit if the item was created without one", version: "1.9.1", platforms: ["ios", "android"] },
            { statusCode: "done", status: "Fixed", text: "Fixed an issue where category tags could not be adjusted", version: "1.9.0", platforms: ["ios", "android"] },
            { statusCode: "done", status: "Fixed", text: "Fixed an occasional issue where English text would appear in the Traditional Chinese (zh-Hant) locale", version: "1.9.0", platforms: ["ios", "android"] },
            { statusCode: "done", status: "Fixed", text: "Fixed a validation error related to duplicate units", version: "1.9.0", platforms: ["ios", "android"] },
            { statusCode: "done", status: "Fixed", text: "Fixed an issue where the Android home screen widget occasionally disappeared after setup", version: "1.8.1", platforms: ["android"] },
            { statusCode: "done", status: "Fixed", text: "Fixed an issue on Android where notification permissions could not be enabled properly and push notifications were not received", version: "1.8.1", platforms: ["android"] }
        ]
    },
    // 日文 (ja)
    ja: {
        faq: [
            {
                category: "基本操作",
                questions: [
                    {
                        q: "「交換サイクル」と「使用期限」の違いは？",
                        a: "交換サイクルは自分で決める交換のリズムです（例：歯ブラシは3か月ごとに交換）。使用期限は商品そのものの期限です（例：スキンケア用品の期限）。両方設定でき、アプリはそれぞれ別々にリマインドします。"
                    },
                    {
                        q: "同じものを複数ストックしている場合はどう記録する？",
                        a: "アイテムの在庫数を増やすだけでOKです。「安全在庫」を設定しておくと、在庫がその数を下回ったときに補充をお知らせします。複数を同時に使う場合（例：洗剤を2本並行して使う）は、1.9.0以降それぞれの状態と期限を個別に記録できます。"
                    },
                    {
                        q: "ホーム画面ウィジェットの追加方法は？",
                        a: "iOS：ホーム画面を長押し→左上の「＋」→「Swap It.」を検索してサイズを選択。<br>Android：ホーム画面を長押し→ウィジェット→「Swap It.」をドラッグ。Androidは1.9.0以降への更新をお願いします（旧バージョンにはウィジェットが消えることがある問題がありました）。"
                    },
                    {
                        q: "1袋使い切ったけど、次の袋はまだ開けたくない。どう記録する？",
                        a: "1つずつ使うアイテムで、交換サイクルを設定している場合や記録だけをしている場合は、使い切ったときに「完了のみ」を選べます。次の袋はストックに残るので、実際に開けたときに「使用開始」をタップしてください。"
                    },
                    {
                        q: "洗濯洗剤がまだ残っていて、100 mLだけ足したときはどう記録する？",
                        a: "洗濯洗剤の詳細画面を開き、「補充」をタップして、今回足した100 mLを入力します。ストックが複数のロットに分かれている場合は、どのロットから先に使うかも選べます。"
                    },
                    {
                        q: "自宅と職場にルテインを1本ずつ置いていて、減るペースが違うときはどう記録する？",
                        a: "同じアイテムで「別の場所」を使い、2本を分けて記録します。設定したい場所に切り替え、自動差し引きの設定をタップして「ここだけ別に設定」を選びます。たとえば、職場では7日ごとに5粒、自宅では7日ごとに2粒と設定できます。"
                    },
                    {
                        q: "日用品を追加するたびに、カテゴリを選び直す必要はある？",
                        a: "コレクションまたは在庫で「日用品」カテゴリを開き、「＋」をタップして手動で追加します。入力画面では「日用品」が選ばれた状態で、保存前に別のカテゴリに変えることもできます。"
                    }
                ]
            },
            {
                category: "同期とデータ",
                questions: [
                    {
                        q: "機種変更でデータは消えますか？",
                        a: "データはまずこの端末に保存されます。Lite以上はファイルのエクスポートとインポートでデータを移せます。PlusとProはログインして個人スペース同期をオンにし、新しい端末で同じアカウントにログインして続けることもできます。家族スペースは同じ家族のメンバー間で同期されます。ファイル移行、個人同期、家族スペースを使わない場合、データはこの端末だけに残ります。"
                    },
                    {
                        q: "ログインや同期の項目が見つかりません",
                        a: "AppleまたはGoogleアカウントでログインすると、PlusとProは設定から個人スペース同期をオンにできます。Lite以上はファイルのエクスポートとインポートで新しい端末へデータを移せます。他の人が作った家族への参加に有料プランは不要です。家族の作成にはPro、または年払いの家族追加を購入したPlusが必要です。"
                    },
                    {
                        q: "家族で一緒に記録できますか？",
                        a: "できます。家族を作って招待すると、アイテム、在庫、替えどきが一緒に更新され、補充や交換の記録も残ります。家族の作成にはPro、または年払いの家族追加を購入したPlusが必要です。招待された人に有料プランは不要です。"
                    },
                    {
                        q: "記録した内容は運営側から見えますか？",
                        a: "アイテム名、写真、メモは匿名統計に含まれません。個人同期や家族スペースを使うと、あなたや家族が引き続き利用できるよう、関連する内容がクラウドに保存されます。同期をオフにし、家族を使っていない場合でも、AI写真認識に同意したうえで実際に開始した場合に限り、選択した写真が処理のためCloudflareに送信されます。"
                    }
                ]
            },
            {
                category: "通知とリマインダー",
                questions: [
                    {
                        q: "リマインダー通知が届きません",
                        a: "まず端末の設定で「Swap It.」の通知権限がオンになっているか確認してください。Androidは1.9.0以降への更新をお願いします（旧バージョンには通知権限を有効にできない問題がありました）。それでも届かない場合は、省電力モードがアプリのバックグラウンド動作を制限していないか確認してください。"
                    }
                ]
            },
            {
                category: "購入とプラン",
                questions: [
                    {
                        q: "プランごとのデータ移行と同期の違いは？",
                        a: "無料版でも主要機能を使えますが、アイテム数・保管場所・カテゴリなどに上限があります。Lite以上はファイルのエクスポートとインポートで端末を変更でき、PlusとProはログイン後に個人スペース同期を利用できます。家族の作成にはPro、または年払いの家族追加を購入したPlusが必要です。他の人が作った家族への参加に有料プランは不要です。"
                    },
                    {
                        q: "機種変更後、購入したプランを復元するには？",
                        a: "購入時と同じApple ID／Googleアカウントでストアにログインし、アプリの設定で「購入の復元」をタップすると、購入したプランの権利を復元できます。アイテムデータは復元されないため、個人スペース同期またはファイルのエクスポートとインポートをご利用ください。再購入は不要です。"
                    }
                ]
            }
        ],
        announcements: [
            {
                date: "2026-12-08",
                tag: "新バージョン",
                version: "2.7.0",
                platforms: ["ios", "android"],
                title: "🗂️ 2.7.0：カテゴリをさらに細かく、同じ商品もすぐ見分けられます",
                content: "アイテムが増えても、カテゴリの中をさらに分けられます。同じものを別の場所で使っているなら、サブタイトルを付ければすぐ見分けられます。<br><br>新機能<br>・サブカテゴリ：カテゴリの中にサブカテゴリを作り、それぞれ色とアイコンを設定。絞り込みからそのまま選べます。<br>・サブタイトル：同じものを別の部屋で使うときや型番が違うときに付けて区別。ブランド・型番・仕様・場所からワンタップで入力できます。<br>・購入リンク：いつも同じお店やネットショップで買うなら、リンクを保存しておけば補充時にタップですぐ開けます。<br><br>改善<br>・ウィジェットの外観：システム・ライト・ダークから選べます。<br>・ストック交換：同じ仕様から優先して減らし、次に使うロットも先に選べます。<br>・リマインド切替：使用量と周期を切り替えるとき、ストック数もまとめて換算します。<br>・リスト：サブタイトルは入力したときだけ表示して、すっきり見やすく。共有時の商品名や価格の取り込みもより正確になりました。"
            },
            {
                date: "2026-11-27",
                tag: "新バージョン",
                version: "2.6.0",
                platforms: ["ios", "android"],
                title: "💳 2.6.0：プラン調整、AI 認識（Beta）も",
                content: "プランを調整しました。使い方に合わせて選ぶだけです。購入済み・登録済みの内容はこれまでどおりです。<br><br>プランの調整<br>・Lite：持ち物が少なく、自分だけで使う。<br>・Plus：持ち物が多く、複数の端末で同期したい。家族と使いたいときは、家族機能も追加できます。<br>・Pro：すべての機能を使い、家族と一緒に管理したい。<br><br>新機能<br>・AI 認識（Beta）：写真 1 枚で、いくつものアイテムをまとめて追加。実験中のため、回数や精度は随時調整します。<br>・同じものを別の場所に：場所ごとに自動で減らすペースを設定できます。<br>・コレクション：期限別に分け、期限が近いものが先頭に。<br>・商品検索：買い物リストから商品画像を探し、タップで取り込み。<br>・ほかのアプリから共有：ショッピングサイトで「共有」をタップすると、買い物リストに追加。<br>・データのエクスポートとインポート：有料プランならファイルに保存して、新しいスマホでインポート。<br><br>改善<br>・ステータス：タイトルの下にほかのスペースの要対応件数を表示し、タップで切り替え。<br>・買い物リスト：作成したアイテムはその行のスペースに直接追加。<br>・同期と安定性を改善しました。"
            },
            {
                date: "2026-11-15",
                tag: "新バージョン",
                version: "2.5.0",
                platforms: ["ios", "android"],
                title: "✍️ 2.5.0：使用量の記録がもっと手軽に",
                content: "改善<br>・よく使う量を固定：最初に記録するとき「次回も同じ量にして、ワンタップで記録する」にチェックすれば、次からはワンタップで記録できます。<br>・記録を間違えたとき：最新の記録を削除する際に、数量を戻すか選べます。周期アイテムで最新の完了記録を削除すると、日付と予備も元に戻ります。<br>・同期の流れを改善しました。"
            },
            {
                date: "2026-11-05",
                tag: "新バージョン",
                version: "2.4.0",
                platforms: ["ios", "android"],
                title: "📱 2.4.0：アプリを開かなくても、替えどきがわかる",
                content: "よく使う入口をアプリの外に出しました。ロック画面、コントロールセンター、アイコンの長押しから、すぐに確認・起動できます。<br><br>新機能<br>・ロック画面ウィジェット（iOS）：ロックを解除しなくても、交換が必要なものを確認できます。<br>・コントロールセンター（iOS）：買い物リストをワンタップで開けるようになりました。<br>・アプリアイコンを長押し：買い物リスト、今日の対応、アイテムを追加にすぐ移動できます。<br><br>改善<br>・ホーム画面ウィジェット：すべてのスペースのアイテムをまとめて表示できます。<br>・使用量アイテム：実際の使用量がわからなくても、使用回数で記録できます。<br>・デフォルトアイテム：周期・使用量・記録のみにあらかじめ分類済みで、必要に応じて調整もできます。<br>・通知：同じ日に対応することが多いときは、1つの通知にまとめてお知らせします。"
            },
            {
                date: "2026-10-28",
                tag: "新機能",
                version: "2.3.0",
                platforms: ["ios", "android"],
                title: "📲 2.3.0：タブレットでも使えるように",
                content: "新機能<br>・iPad と iPhone Duo に対応しました。Android もタブレットに対応しています。<br><br>改善<br>・システムコンポーネントを更新し、安定性を向上しました。"
            },
            {
                "date": "2026-10-21",
                "tag": "大型アップデート",
                "version": "2.2.0",
                "platforms": [
                    "ios",
                    "android"
                ],
                "title": "Swap It. 2.2.0。「使う」ことを、もっとまるごと記録できるようになりました。",
                "content": "これまでは、使い切ったら新しいものに替えるだけ。予備があといくつあるか、どのサイズを買ったか、どこで買ったかは、自分で覚えておくしかありませんでした。<br>いまは、どれだけ補充したか、どの分に替えたか、どこで買ったか、いくらだったかが残ります。<br><br>ティッシュをまとめて買ってきて、ひとつはトイレ、ひとつはリビングへ。どちらかがなくなったら予備から出すだけで、開けばすぐにわかります。<br><br>新機能<br>・はじめてでも迷わない：インタラクティブな使い方ガイドを追加。順番にタップするだけで使い方がわかります。<br>・交換がもっと自然に：補充と交換を分けて記録でき、交換するときはどの予備に替えるかを選べます。<br>・どこで買って、いくらだったか：購入先と金額を記録でき、あとから見返せます。<br>・使うペースがわかる：使用記録で、今月どれだけ使って、いくら使ったかがわかります。<br>・同じものでもサイズ違い：予備に規格を設定でき、大きいパックと小さいパックを区別できます。<br><br>改善<br>・使用量の操作：「使った」「補充」「予備から補充」の手順が少なく、わかりやすくなりました。<br>・アイテムの追加：入力項目を必須と任意に分け、入力しやすくなりました。<br>・アイテムの写真：切り抜かずに元の写真のまま使えます。<br><br>修正<br>・同期と全体の安定性を向上しました。",
                "images": [
                    {
                        "src": "assets/screenshots/ja/16_item_form.png",
                        "caption": "アイテム追加：必須・リマインド・任意の項目を分け、詳細は必要なときに入力。"
                    },
                    {
                        "src": "assets/screenshots/ja/57_spec_layers.png",
                        "caption": "予備の規格：サイズ違いを分けて記録。"
                    },
                    {
                        "src": "assets/screenshots/ja/58_purchase_compare.png",
                        "caption": "購入記録：購入先と金額を残せます。"
                    },
                    {
                        "src": "assets/screenshots/ja/59_advanced_review.png",
                        "caption": "交換の振り返り：交換が遅れがちなアイテムや、毎回の交換タイミングを確認。"
                    },
                    {
                        "src": "assets/screenshots/ja/60_advanced_spend.png",
                        "caption": "購入金額：かかった費用を振り返れます。"
                    }
                ]
            },
            {
                date: "2026-09-07",
                tag: "大型アップデート",
                version: "2.0.0",
                platforms: ["ios", "android"],
                title: "🏠 2.0.0：ひとりで記録していたことが、家族で一緒に記録できるように",
                content: "以前は、家のものを自分で記録し、自分で替え、自分で補充していました。いまは家族を作って招けば、残りが少なくなったものや替えどきのものが、開くだけでわかります。<br>誰が補充したか、誰が替えたかは、家族の動きに残ります。<br><br>新機能：<br>・個人スペースの自動同期：Pro アカウントでオンにできます。手動のバックアップと復元は不要です<br>・この場所に何があるか：管理画面の保管場所から、中のアイテムを直接確認できます<br>・使用中の写真を残せます：1つのアイテムにつき最大3枚。タップで拡大できます",
                images: [
                    { src: "assets/screenshots/ja/34_family_spaces_list.png", caption: "家族スペース：家族を作って招けます。" },
                    { src: "assets/screenshots/ja/36_family_activity.png", caption: "家族の動き：誰が補充したか、誰が替えたか。" },
                    { src: "assets/screenshots/ja/53_item_record_photos.png", caption: "使用写真：1件あたり最大3枚。タップで拡大。" }
                ]
            },
            {
                date: "2026-07-27",
                tag: "新バージョン",
                version: "1.10.0",
                platforms: ["ios", "android"],
                title: "🗂️ 1.10.0 公開：パーソナルスペース登場、表示体験を全面的に改善",
                content: "✨ パーソナルスペース：使う場所やシーンごとにアイテムを分けて管理できます。スペースごとに独立しているので、管理がわかりやすくなります<br><br>改善：<br>・表示と文言：アイテムのサムネイル、在庫カードやラベルを調整し、表現をより適切に見直しました<br><br>修正：<br>・期限日とリマインド：期限日が「状況」画面に正しく表示され、設定したリマインド日数が画面と通知の両方に一貫して反映されます"
            },
            {
                date: "2026-07-21",
                tag: "新機能",
                version: "1.9.3",
                platforms: ["ios", "android"],
                title: "🎨 1.9.3公開：在庫の並べ替えとステッカーのカスタム外観",
                content: "今回のアップデートは在庫整理とステッカーのカスタマイズが中心です：<br><br>✨ 並べ替え機能：在庫は緊急度・使用量・名前・追加日時で並べ替え可能、コレクションはドラッグで順番を変更できます<br>✨ アイテムの外観：背景色を追加できます。自作のステッカーも線の色・回転・サイズを後から調整できます<br>✨ アイテムの追加：作成時にプリセットアイテムの画像を写真として選べます<br><br>改善：在庫の有効期限はアイテム編集時にも設定できるようになりました。サムネイルは複数の画面で表示がより統一され、ステッカーが切り取られなくなりました。<br><br>修正：使用量調整時の操作の問題と、使用日数で並べ替える際の計算方法を修正しました。"
            },
            {
                date: "2026-07-16",
                tag: "改善",
                version: "1.9.1",
                platforms: ["ios", "android"],
                title: "🔧 1.9.1：カテゴリアイコンを追加、アイテム編集と単位表示の不具合を修正",
                content: "改善：<br>・カテゴリアイコンとカラーの選択肢を追加<br>・生体認証がオフのとき、アプリロックが設定画面へ案内するように<br><br>修正：<br>・アイテム編集：写真のないアイテムでも写真選択の入り口が消えないように修正<br>・在庫の単位：未設定のときは空欄のままにし、既定の単位が誤って表示されないように修正"
            },
            {
                date: "2026-07-11",
                tag: "新バージョン",
                version: "1.9.0",
                platforms: ["ios", "android"],
                title: "🚀 1.9.0 公開：バッチごとの期限管理、カスタムフィールド、よりスマートな複数使用管理",
                content: "1.9.0では、日常により寄り添った機能アップグレードをお届けします！<br><br>✨ バッチ期限管理：ストックを購入分ごとに分けて期限を設定<br>✨ 開封後の使用期限：開封日に合わせて期限を計算<br>✨ 複数同時使用：それぞれの状態と期限を並べて確認<br>✨ カスタム項目：自由な情報をアイテムに追加<br>✨ 言語切替：設定からアプリの表示言語を選択<br>✨ リマインダー設定：何日前に知らせるかを設定可能（Proならアイテムごとに）<br>✨ 使用量アイテムを刷新：使用量と予備の数を分けて管理し、使い切ったら自動で新しい予備に切り替わります<br>✨ 使用時間の調整：使用量アイテムを記録する際に使用時間を調整できるようになりました<br>✨ インターフェース刷新：デザインを整理し、状態がひと目でわかるように<br><br>さらに、全体的な安定性を向上し、より快適にご利用いただけます。",
                images: [
                    { src: "assets/news/1.9.0/ja/item-detail-full-info.webp", caption: "使用期限と開封後の使用期限：それぞれを個別に管理し、残り日数をひと目で確認できます。" },
                    { src: "assets/news/1.9.0/ja/item-detail-custom-fields.webp", caption: "詳しい情報：フル画面で製品名、メーカー、型番、専用消耗品の型番、シリアル番号、購入先まで確認できます。" },
                    { src: "assets/news/1.9.0/ja/language-menu-open.webp", caption: "表示言語：設定からシステムに合わせる、繁體中文、English、日本語、한국어を直接選べます。" }
                ]
            },
            {
                date: "2026-06-15",
                tag: "お知らせ",
                title: "✨ 「Swap It.」へようこそ",
                content: "アプリをダウンロードいただきありがとうございます！より良い体験を目指して改善を続けています。ご意見・ご要望はいつでもお寄せください。"
            }
        ],
        roadmap: [
            {
                statusCode: "done",
                status: "完了",
                items: [
                    "2.7.0: カテゴリの中にサブカテゴリを作り、絞り込みからそのまま選べます。",
                    "2.7.0: 同じ商品にサブタイトルを付けて区別。ブランド・型番・仕様・場所からワンタップで入力できます。",
                    "2.7.0: 購入リンクを保存して、補充時にタップですぐ開けます。",
                    "2.6.0: AI 認識（Beta）：写真 1 枚で、いくつものアイテムをまとめて追加。",
                    "2.6.0: 同じものを別の場所に置いても、場所ごとに自動で減らすペースを設定できます。",
                    "2.6.0: コレクションを期限別に分け、期限が近いものが先頭に。",
                    "2.6.0: 買い物リストから商品画像を探し、タップで取り込み。",
                    "2.6.0: ショッピングサイトで「共有」をタップすると、買い物リストに追加。",
                    "2.6.0: 有料プランならデータをファイルに保存して、新しいスマホでインポート。",
                    "2.5.0: よく使う量を固定して、ワンタップで記録できます。",
                    "2.5.0: 最新の記録を削除するとき、数量と日付を元に戻せます。",
                    "2.4.0: ロック画面ウィジェット（iOS）：ロックを解除しなくても、交換が必要なものを確認できます。",
                    "2.4.0: コントロールセンター（iOS）：買い物リストをワンタップで開けるようになりました。",
                    "2.4.0: アプリアイコンを長押し：買い物リスト、今日の対応、アイテムを追加にすぐ移動できます。",
                    "2.3.0: iPad と iPhone Duo に対応しました。Android もタブレットに対応しています。",
                    "2.2.0: はじめてでも迷わない：インタラクティブな使い方ガイドを追加。順番にタップするだけで使い方がわかります。",
                    "2.2.0: 交換がもっと自然に：補充と交換を分けて記録でき、交換するときはどの予備に替えるかを選べます。",
                    "2.2.0: どこで買って、いくらだったか：購入先と金額を記録でき、あとから見返せます。",
                    "2.2.0: 使うペースがわかる：使用記録で、今月どれだけ使って、いくら使ったかがわかります。",
                    "2.2.0: 同じものでもサイズ違い：予備に規格を設定でき、大きいパックと小さいパックを区別できます。",
                    "家族スペース：家族を作って招き、替えどきや補充を一緒に確認。誰がしたかは家族の動きに残ります",
                    "個人スペースの自動同期：Pro でオンにでき、端末を変えてもデータを引き継げます",
                    "保管場所から中のアイテムを直接確認",
                    "アイテムに使用写真を残せる（1件あたり最大3枚）",
                    "パーソナルスペース：使う場所やシーンごとにアイテムを分けて管理",
                    "使用期限と開封後の使用期限 (PAO) の管理に対応",
                    "使用量アイテムを記録する際に使用時間を調整可能に",
                    "アプリ内での表示言語切り替え"
                ]
            }
        ],
        bugs: [
            { statusCode: "done", status: "修正済み", text: "ステータス画面で期限リマインダーの表示が不具合になる問題を修正。設定したリマインド日数も画面と通知に一貫して反映されるように", version: "1.10.0", platforms: ["ios", "android"] },
            { statusCode: "done", status: "修正済み", text: "ホーム画面ウィジェットで一部のアイテム情報の表示が不安定だった問題を修正", version: "1.9.2", platforms: ["android"] },
            { statusCode: "done", status: "修正済み", text: "画像なしでアイテムを作成した場合、後から編集で画像を追加できない問題", version: "1.9.1", platforms: ["ios", "android"] },
            { statusCode: "done", status: "修正済み", text: "カテゴリタグが調整できない問題を修正", version: "1.9.0", platforms: ["ios", "android"] },
            { statusCode: "done", status: "修正済み", text: "繁体字中国語（zh-Hant）のロケールで時々英語が表示される問題を修正", version: "1.9.0", platforms: ["ios", "android"] },
            { statusCode: "done", status: "修正済み", text: "単位の重複判定に関するエラーを修正", version: "1.9.0", platforms: ["ios", "android"] },
            { statusCode: "done", status: "修正済み", text: "Androidのホーム画面ウィジェットが設定後に時々消える問題を修正", version: "1.8.1", platforms: ["android"] },
            { statusCode: "done", status: "修正済み", text: "Androidで通知権限が正常に有効にできず、プッシュ通知が届かない問題を修正", version: "1.8.1", platforms: ["android"] }
        ]
    },
    // 韓文 (ko)
    ko: {
        faq: [
            {
                category: "기본 사용법",
                questions: [
                    {
                        q: "'교체 주기'와 '유통기한'은 무엇이 다른가요?",
                        a: "교체 주기는 직접 정하는 교체 리듬입니다(예: 칫솔은 3개월마다 교체). 유통기한은 제품 자체의 기한입니다(예: 화장품 사용기한). 둘 다 설정할 수 있고, 앱이 각각 따로 알려드립니다."
                    },
                    {
                        q: "같은 물건을 여러 개 쟁여두면 어떻게 기록하나요?",
                        a: "물품의 재고 수량을 늘리면 됩니다. '안전 재고'를 설정해 두면 재고가 그 수치 아래로 내려갈 때 보충 알림을 받을 수 있어요. 여러 개를 동시에 사용하는 경우(예: 세제 두 통을 같이 사용), 1.9.0부터는 각각의 상태와 기한을 따로 기록할 수 있습니다."
                    },
                    {
                        q: "홈 화면 위젯은 어떻게 추가하나요?",
                        a: "iOS: 홈 화면을 길게 누르고 왼쪽 위 '+'를 눌러 'Swap It.'을 검색한 뒤 크기를 선택하세요.<br>Android: 홈 화면을 길게 누르고 '위젯'에서 'Swap It.'을 끌어다 놓으세요. Android는 1.9.0 이상으로 업데이트해 주세요(이전 버전에는 위젯이 사라지는 문제가 있었습니다)."
                    },
                    {
                        q: "한 팩을 다 썼는데 다음 팩은 아직 뜯고 싶지 않아요. 어떻게 기록하나요?",
                        a: "한 번에 하나씩 쓰는 물품을 주기에 맞춰 알림 받거나 기록만 하는 경우, 다 썼을 때 ‘완료만 하기’를 선택할 수 있어요. 다음 팩은 재고에 남으니 실제로 뜯을 때 ‘사용 시작’을 누르세요."
                    },
                    {
                        q: "세탁 세제가 아직 남아서 100 mL만 채웠어요. 어떻게 기록하나요?",
                        a: "세탁 세제 상세 화면에서 ‘보충’을 누르고 이번에 채운 양인 100 mL를 입력하세요. 재고가 여러 묶음으로 나뉘어 있으면 어느 묶음에서 먼저 꺼낼지도 선택할 수 있어요."
                    },
                    {
                        q: "집과 회사에 루테인을 한 통씩 두고 먹는 속도가 다른데, 어떻게 기록하나요?",
                        a: "같은 물품에서 ‘새 장소’를 눌러 두 통을 따로 기록하세요. 설정할 장소로 전환한 뒤 자동 차감 설정을 눌러 ‘여기만 따로 설정’을 선택하세요. 예를 들어 회사에서는 7일마다 5알, 집에서는 7일마다 2알씩 차감할 수 있어요."
                    },
                    {
                        q: "생활용품을 추가할 때마다 카테고리를 다시 골라야 하나요?",
                        a: "컬렉션이나 재고에서 ‘생활용품’ 카테고리로 이동한 뒤 ‘＋’를 눌러 직접 추가하세요. 입력 화면에 ‘생활용품’이 미리 선택되며, 저장하기 전에 다른 카테고리로 바꿀 수도 있어요."
                    }
                ]
            },
            {
                category: "동기화와 데이터",
                questions: [
                    {
                        q: "휴대폰을 바꾸면 데이터가 사라지나요?",
                        a: "데이터는 먼저 이 휴대폰에 저장됩니다. Lite 이상은 파일 내보내기와 가져오기로 데이터를 옮길 수 있습니다. Plus와 Pro는 로그인 후 개인 공간 동기화를 켜고 새 휴대폰에서 같은 계정으로 로그인해 이어서 사용할 수도 있습니다. 가족 공간은 같은 가족 구성원 사이에서 동기화됩니다. 파일 이전, 개인 동기화, 가족 공간을 사용하지 않으면 데이터는 이 휴대폰에만 남습니다."
                    },
                    {
                        q: "로그인이나 동기화 메뉴가 보이지 않아요",
                        a: "Apple 또는 Google 계정으로 로그인하면 Plus와 Pro는 설정에서 개인 공간 동기화를 켤 수 있습니다. Lite 이상은 파일 내보내기와 가져오기로 새 휴대폰에 데이터를 옮길 수 있습니다. 다른 사람이 만든 가족에 참여하는 데 유료 요금제는 필요하지 않습니다. 가족을 만들려면 Pro 또는 연간 가족 추가 기능을 구매한 Plus가 필요합니다."
                    },
                    {
                        q: "가족이 함께 기록할 수 있나요?",
                        a: "가능합니다. 가족을 만들고 초대하면 물건, 재고, 교체 시기가 함께 갱신되고 보충 및 교체 기록도 남습니다. 가족을 만들려면 Pro 또는 연간 가족 추가 기능을 구매한 Plus가 필요합니다. 초대받은 사람은 유료 요금제가 없어도 됩니다."
                    },
                    {
                        q: "제가 기록한 내용을 운영진이 볼 수 있나요?",
                        a: "물건 이름, 사진, 메모는 익명 통계에 포함되지 않습니다. 개인 동기화나 가족 공간을 사용하면 본인이나 가족이 계속 이용할 수 있도록 관련 내용이 클라우드에 저장됩니다. 동기화를 끄고 가족을 사용하지 않더라도 AI 사진 인식에 동의하고 실제로 시작한 경우에만 선택한 사진이 처리를 위해 Cloudflare로 전송됩니다."
                    }
                ]
            },
            {
                category: "알림 및 리마인더",
                questions: [
                    {
                        q: "리마인더 알림이 오지 않아요",
                        a: "먼저 시스템 설정에서 'Swap It.'의 알림 권한이 켜져 있는지 확인하세요. Android는 1.9.0 이상으로 업데이트해 주세요(이전 버전에는 알림 권한을 켤 수 없는 문제가 있었습니다). 그래도 오지 않으면 절전 모드가 앱의 백그라운드 동작을 제한하고 있지 않은지 확인해 보세요."
                    }
                ]
            },
            {
                category: "구매 및 요금제",
                questions: [
                    {
                        q: "요금제별 데이터 이전과 동기화는 어떻게 다른가요?",
                        a: "무료 버전에서도 핵심 기능을 사용할 수 있지만 물품 수, 보관 위치, 카테고리 등에 제한이 있습니다. Lite 이상은 파일 내보내기와 가져오기로 새 휴대폰에 데이터를 옮길 수 있고, Plus와 Pro는 로그인 후 개인 공간 동기화를 사용할 수 있습니다. 가족을 만들려면 Pro 또는 연간 가족 추가 기능을 구매한 Plus가 필요합니다. 다른 사람이 만든 가족에 참여하는 데 유료 요금제는 필요하지 않습니다."
                    },
                    {
                        q: "새 휴대폰에서 구매한 요금제를 어떻게 복원하나요?",
                        a: "구매할 때 사용한 것과 같은 Apple ID/Google 계정으로 스토어에 로그인한 뒤 앱 설정에서 '구매 복원'을 누르면 구매한 요금제 권한을 복원할 수 있습니다. 물품 데이터는 복원되지 않으므로 개인 공간 동기화 또는 파일 내보내기와 가져오기를 이용해 주세요. 다시 결제할 필요는 없습니다."
                    }
                ]
            }
        ],
        announcements: [
            {
                date: "2026-12-08",
                tag: "새 버전",
                version: "2.7.0",
                platforms: ["ios", "android"],
                title: "🗂️ 2.7.0: 카테고리를 더 세분화하고, 같은 물건도 쉽게 구분해요",
                content: "물건이 많아지면 카테고리 아래를 한 번 더 나눌 수 있어요. 같은 물건을 여러 곳에 두었다면 부제를 붙여 바로 구분해요.<br><br>새 기능<br>・하위 카테고리: 카테고리 아래에 하위 카테고리를 만들고 각각 색상과 아이콘을 골라, 필터에서 바로 선택해요.<br>・부제: 같은 물건을 다른 방에 두거나 모델이 다를 때 부제를 붙여 구분해요. 브랜드·모델명·규격·위치에서 한 번에 불러올 수 있어요.<br>・구매 링크: 늘 같은 매장이나 쇼핑몰에서 다시 산다면 링크를 저장해 두고, 보충할 때 한 번 눌러 바로 열어요.<br><br>개선<br>・위젯 모양: 시스템, 라이트, 다크 중에서 고를 수 있어요.<br>・여분 교체: 같은 규격부터 먼저 차감하고, 다음에 쓸 배치도 미리 고를 수 있어요.<br>・알림 방식 전환: 사용량과 주기를 바꿀 때 여분 수량도 함께 환산돼요.<br>・목록: 부제는 입력했을 때만 보여 화면이 깔끔해요. 공유할 때 상품명과 가격도 더 정확하게 가져와요."
            },
            {
                date: "2026-11-27",
                tag: "새 버전",
                version: "2.6.0",
                platforms: ["ios", "android"],
                title: "💳 2.6.0: 요금제 조정, AI 인식(Beta)도 함께",
                content: "요금제를 조정했어요. 쓰는 방식에 맞게 고르기만 하면 돼요. 이미 구매했거나 구독 중인 혜택은 그대로예요.<br><br>요금제 조정<br>・Lite: 물건이 많지 않고, 혼자 쓸 때.<br>・Plus: 물건이 많고, 여러 기기에서 동기화하고 싶을 때. 가족과 함께 쓰고 싶다면 가족 기능도 추가할 수 있어요.<br>・Pro: 모든 기능을 쓰고, 가족과 함께 관리하고 싶을 때.<br><br>새 기능<br>・AI 인식(Beta): 사진 한 장으로 여러 물건을 한 번에 추가해요. 실험 중이라 횟수와 품질은 수시로 조정될 수 있어요.<br>・같은 물건을 여러 곳에: 장소마다 자동 차감 속도를 따로 설정해요.<br>・컬렉션: 기한별로 나누고, 곧 기한이 되는 물건이 맨 앞에.<br>・상품 검색: 쇼핑 목록에서 상품 이미지를 찾아 한 번 눌러 가져와요.<br>・다른 앱에서 공유: 쇼핑 사이트에서 「공유」를 누르면 쇼핑 목록에 추가돼요.<br>・데이터 내보내기와 가져오기: 유료 요금제는 파일로 저장해서 새 휴대폰에서 가져올 수 있어요.<br><br>개선<br>・현황: 제목 아래에 다른 공간에서 처리할 물건 수가 보이고, 누르면 바로 이동해요.<br>・쇼핑 목록: 만든 물건은 그 줄의 공간에 바로 추가돼요.<br>・동기화와 안정성을 개선했어요."
            },
            {
                date: "2026-11-15",
                tag: "새 버전",
                version: "2.5.0",
                platforms: ["ios", "android"],
                title: "✍️ 2.5.0: 사용량 기록이 더 간편해졌어요",
                content: "개선<br>・자주 쓰는 양 고정: 처음 기록할 때 「다음에도 같은 양으로 한 번에 기록하기」를 체크하면, 다음부터는 한 번만 눌러 기록돼요.<br>・잘못 기록했을 때: 최신 기록을 삭제할 때 수량을 되돌릴지 선택할 수 있어요. 주기 물품은 최신 완료 기록을 삭제하면 날짜와 예비품도 원래대로 돌아가요.<br>・동기화 과정을 개선했어요."
            },
            {
                date: "2026-11-05",
                tag: "새 버전",
                version: "2.4.0",
                platforms: ["ios", "android"],
                title: "📱 2.4.0: 앱을 열지 않아도 바꿀 물건이 보여요",
                content: "자주 쓰는 입구를 앱 밖으로 꺼냈어요. 잠금 화면, 제어 센터, 앱 아이콘 길게 누르기로 바로 확인하고 열 수 있어요.<br><br>새로운 기능<br>・잠금 화면 위젯(iOS): 잠금을 풀지 않아도 바꿀 물건을 확인할 수 있어요.<br>・제어 센터(iOS): 쇼핑 목록을 한 번에 열 수 있어요.<br>・앱 아이콘 길게 누르기: 쇼핑 목록, 오늘 처리할 일, 물품 추가로 바로 이동할 수 있어요.<br><br>개선<br>・홈 화면 위젯: 모든 공간의 물품을 한 번에 볼 수 있어요.<br>・사용량 물품: 실제 사용량을 모르더라도 사용 횟수로 기록할 수 있어요.<br>・기본 물품: 주기, 사용량, 기록만으로 미리 분류되어 있고, 필요에 맞게 조정할 수도 있어요.<br>・알림: 같은 날 처리할 일이 많으면 하나의 알림으로 묶어서 알려 드려요."
            },
            {
                date: "2026-10-28",
                tag: "새로운 기능",
                version: "2.3.0",
                platforms: ["ios", "android"],
                title: "📲 2.3.0: 태블릿에서도 쓸 수 있어요",
                content: "새로운 기능<br>・iPad와 iPhone Duo를 지원합니다. Android도 태블릿을 지원해요.<br><br>개선<br>・시스템 구성 요소를 업데이트해 안정성을 개선했어요."
            },
            {
                "date": "2026-10-21",
                "tag": "대규모 업데이트",
                "version": "2.2.0",
                "platforms": [
                    "ios",
                    "android"
                ],
                "title": "Swap It. 2.2.0, '쓰는 일'을 더 온전하게 기록할 수 있게 되었습니다.",
                "content": "이전에는 다 쓰면 새것으로 바꾸기만 했습니다. 예비가 몇 개 남았는지, 어떤 크기를 샀는지, 어디서 샀는지는 직접 기억해야 했습니다.<br>이제는 얼마나 보충했는지, 어느 묶음으로 바꿨는지, 어디서 샀는지, 얼마였는지가 모두 남습니다.<br><br>휴지를 한 묶음 사 와서 하나는 화장실에, 하나는 거실에 두고, 어느 쪽이든 다 쓰면 예비에서 꺼내면 됩니다. 앱을 열면 바로 보입니다.<br><br>새로운 기능<br>・처음이어도 걱정 없이: 인터랙티브 사용 가이드가 추가되어 차례대로 누르기만 하면 사용법을 알 수 있습니다.<br>・교체가 더 자연스럽게: 보충과 교체를 나눠 기록하고, 교체할 때 어느 예비 묶음으로 바꿀지 고를 수 있습니다.<br>・어디서 샀고 얼마였는지: 구매처와 금액을 기록해 두고 나중에 다시 볼 수 있습니다.<br>・얼마나 빨리 쓰는지: 사용 기록에서 이번 달에 얼마나 쓰고 얼마를 썼는지 볼 수 있습니다.<br>・같은 물건, 다른 크기: 예비에 규격을 설정해 큰 팩과 작은 팩을 구분할 수 있습니다.<br><br>개선<br>・사용량 조작: 사용함, 보충, 예비품에서 꺼내기의 단계가 줄고 더 알기 쉬워졌습니다.<br>・물품 추가: 입력 항목을 필수와 선택으로 나눠 더 쉽게 입력할 수 있습니다.<br>・물품 사진: 배경을 제거하지 않고 원본 사진 그대로 쓸 수 있습니다.<br><br>수정<br>・동기화와 전체 안정성을 개선했어요.",
                "images": [
                    {
                        "src": "assets/screenshots/ko/16_item_form.png",
                        "caption": "물품 추가: 필수 항목, 알림 설정, 선택 항목을 나눠 필요한 내용부터 입력해요."
                    },
                    {
                        "src": "assets/screenshots/ko/57_spec_layers.png",
                        "caption": "예비품 규격: 크기가 다른 팩을 나눠 기록해요."
                    },
                    {
                        "src": "assets/screenshots/ko/58_purchase_compare.png",
                        "caption": "구매 기록: 구매처와 금액을 남겨요."
                    },
                    {
                        "src": "assets/screenshots/ko/59_advanced_review.png",
                        "caption": "교체 돌아보기: 자주 늦게 교체하는 물품과 매번 제때 교체했는지 확인해요."
                    },
                    {
                        "src": "assets/screenshots/ko/60_advanced_spend.png",
                        "caption": "구매 지출: 쓴 금액을 돌아봐요."
                    }
                ]
            },
            {
                date: "2026-09-07",
                tag: "대규모 업데이트",
                version: "2.0.0",
                platforms: ["ios", "android"],
                title: "🏠 2.0.0: 혼자 기록하던 일이 가족이 함께 기록하는 일이 되었습니다",
                content: "이전에는 집안의 물건을 직접 기록하고, 직접 교체하고, 직접 보충했습니다. 이제는 가족을 만들고 초대하면, 무엇이 바닥나고 무엇이 교체 시기인지 열기만 해도 볼 수 있습니다.<br>누가 보충했는지, 누가 교체했는지는 가족 활동에 남습니다.<br><br>새로운 기능:<br>・개인 공간 자동 동기화: Pro 계정에서 켤 수 있으며, 더 이상 직접 백업하고 복원할 필요가 없습니다<br>・이 자리에 무엇이 있는지: 관리 화면의 보관 위치에서 그곳의 물품을 바로 볼 수 있습니다<br>・사용 사진을 남길 수 있습니다: 물품당 최대 3장, 탭하면 크게 볼 수 있습니다",
                images: [
                    { src: "assets/screenshots/ko/34_family_spaces_list.png", caption: "가족 공간: 가족을 만들고 초대할 수 있습니다." },
                    { src: "assets/screenshots/ko/36_family_activity.png", caption: "가족 활동: 누가 보충했는지, 누가 교체했는지." },
                    { src: "assets/screenshots/ko/53_item_record_photos.png", caption: "사용 사진: 물품당 최대 3장, 탭하면 크게 볼 수 있습니다." }
                ]
            },
            {
                date: "2026-07-27",
                tag: "새 버전",
                version: "1.10.0",
                platforms: ["ios", "android"],
                title: "🗂️ 1.10.0 출시: 개인 공간 등장, 화면 경험 전면 개선",
                content: "✨ 개인 공간: 사용하는 장소나 상황에 따라 물품을 나누어 관리할 수 있습니다. 공간마다 독립되어 있어 물품 관리가 더 명확해집니다<br><br>개선:<br>・화면 및 문구: 물품 썸네일, 재고 카드와 라벨을 조정하고 표현을 더 알맞게 다듬었습니다<br><br>수정:<br>・유효 기한 및 알림: 유효 기한이 '현황' 화면에 정상적으로 표시되고, 설정한 알림 일수가 화면과 알림에 일관되게 적용됩니다"
            },
            {
                date: "2026-07-21",
                tag: "새로운 기능",
                version: "1.9.3",
                platforms: ["ios", "android"],
                title: "🎨 1.9.3 출시: 재고 정렬과 스티커 커스텀 외관",
                content: "이번 업데이트는 재고 정리와 스티커 커스터마이징에 집중했습니다:<br><br>✨ 정렬 기능: 재고를 긴급도・사용량・이름・추가 시간순으로 정렬할 수 있고, 컬렉션은 드래그로 순서를 바꿀 수 있습니다<br>✨ 물품 외관: 배경색을 추가할 수 있습니다. 직접 만든 스티커도 다시 열어 테두리 색상, 회전, 크기를 조정할 수 있습니다<br>✨ 물품 추가: 만들 때 기본 제공 물품의 이미지를 사진으로 선택할 수 있습니다<br><br>개선: 재고 유효기간을 물품 편집 시에도 설정할 수 있게 되었습니다. 썸네일은 여러 화면에서 더 일관되게 표시되고, 스티커가 잘리지 않습니다.<br><br>수정: 사용량 조정 시 발생하던 조작 문제와, 사용 일수 기준 정렬 시 계산 방식을 수정했습니다."
            },
            {
                date: "2026-07-16",
                tag: "개선",
                version: "1.9.1",
                platforms: ["ios", "android"],
                title: "🔧 1.9.1: 카테고리 아이콘 추가, 물품 편집 및 단위 표시 문제 수정",
                content: "개선:<br>・카테고리 아이콘과 색상 옵션 추가<br>・생체 인식이 꺼져 있을 때 앱 잠금이 설정 화면으로 안내<br><br>수정:<br>・물품 편집: 사진이 없는 물품도 사진 선택 진입점이 사라지지 않도록 수정<br>・재고 단위: 설정하지 않았을 때 기본 단위로 표시되지 않고 비워 둠"
            },
            {
                date: "2026-07-11",
                tag: "새 버전",
                version: "1.9.0",
                platforms: ["ios", "android"],
                title: "🚀 1.9.0 출시: 재고별 유통기한, 사용자 정의 필드 및 더 스마트한 여러 개 사용 관리",
                content: "1.9.0는 일상에 더 밀접한 기능 업그레이드를 제공합니다!<br><br>✨ 재고별 유통기한: 재고를 구매분별로 나눠 각각 기한 설정<br>✨ 개봉 후 사용기한: 개봉일에 맞춰 기한 계산<br>✨ 여러 개 동시 사용: 각각의 상태와 기한을 나란히 확인<br>✨ 사용자 정의 필드: 물품에 자유롭게 정보 추가<br>✨ 언어 전환: 설정에서 앱 표시 언어 직접 선택<br>✨ 알림 설정: 며칠 전에 알릴지 설정 (Pro 사용자는 물품별 설정 가능)<br>✨ 사용량 아이템 재설계: 사용량과 여분 수량을 따로 계산하고, 다 쓰면 자동으로 새 여분으로 바뀝니다<br>✨ 사용 시간 조정: 사용량 아이템 기록 시 사용 시간을 조정할 수 있습니다<br>✨ 인터페이스 개편: 상태를 한눈에 확인할 수 있는 깔끔한 디자인<br><br>또한 전반적인 안정성을 개선하여 더욱 원활하게 이용하실 수 있습니다.",
                images: [
                    { src: "assets/news/1.9.0/ko/item-detail-full-info.webp", caption: "유통기한과 개봉 후 사용기한: 각각 따로 관리하고 남은 일수를 한눈에 확인할 수 있어요." },
                    { src: "assets/news/1.9.0/ko/item-detail-custom-fields.webp", caption: "상세 정보: 전체 휴대폰 화면에서 제품명, 브랜드, 모델, 전용 소모품 모델, 일련번호와 구매처까지 확인하세요." },
                    { src: "assets/news/1.9.0/ko/language-menu-open.webp", caption: "언어 설정: 설정에서 시스템 설정 따르기, 繁體中文, English, 日本語, 한국어를 바로 선택할 수 있어요." }
                ]
            },
            {
                date: "2026-06-15",
                tag: "공지",
                title: "✨ 'Swap It.'에 오신 것을 환영합니다",
                content: "앱을 다운로드해 주셔서 감사합니다! 더 나은 사용 경험을 위해 계속 개선하고 있습니다. 의견이 있으시면 언제든지 알려주세요."
            }
        ],
        roadmap: [
            {
                statusCode: "done",
                status: "완료",
                items: [
                    "2.7.0: 카테고리 아래에 하위 카테고리를 만들고 필터에서 바로 선택해요.",
                    "2.7.0: 같은 물건에 부제를 붙여 구분하고, 브랜드·모델명·규격·위치에서 한 번에 불러와요.",
                    "2.7.0: 구매 링크를 저장해 두고 보충할 때 한 번 눌러 열어요.",
                    "2.6.0: AI 인식(Beta): 사진 한 장으로 여러 물건을 한 번에 추가해요.",
                    "2.6.0: 같은 물건을 여러 곳에 두어도 장소마다 자동 차감 속도를 따로 설정해요.",
                    "2.6.0: 컬렉션을 기한별로 나누고, 곧 기한이 되는 물건을 맨 앞에 보여줘요.",
                    "2.6.0: 쇼핑 목록에서 상품 이미지를 찾아 한 번 눌러 가져와요.",
                    "2.6.0: 쇼핑 사이트에서 「공유」를 누르면 쇼핑 목록에 추가돼요.",
                    "2.6.0: 유료 요금제는 데이터를 파일로 내보내고 새 휴대폰에서 가져올 수 있어요.",
                    "2.5.0: 자주 쓰는 양을 고정하고 한 번만 눌러 기록할 수 있어요.",
                    "2.5.0: 최신 기록을 삭제할 때 수량과 날짜를 되돌릴 수 있어요.",
                    "2.4.0: 잠금 화면 위젯(iOS): 잠금을 풀지 않아도 바꿀 물건을 확인할 수 있어요.",
                    "2.4.0: 제어 센터(iOS): 쇼핑 목록을 한 번에 열 수 있어요.",
                    "2.4.0: 앱 아이콘 길게 누르기: 쇼핑 목록, 오늘 처리할 일, 물품 추가로 바로 이동할 수 있어요.",
                    "2.3.0: iPad와 iPhone Duo를 지원합니다. Android도 태블릿을 지원해요.",
                    "2.2.0: 처음이어도 걱정 없이: 인터랙티브 사용 가이드가 추가되어 차례대로 누르기만 하면 사용법을 알 수 있습니다.",
                    "2.2.0: 교체가 더 자연스럽게: 보충과 교체를 나눠 기록하고, 교체할 때 어느 예비 묶음으로 바꿀지 고를 수 있습니다.",
                    "2.2.0: 어디서 샀고 얼마였는지: 구매처와 금액을 기록해 두고 나중에 다시 볼 수 있습니다.",
                    "2.2.0: 얼마나 빨리 쓰는지: 사용 기록에서 이번 달에 얼마나 쓰고 얼마를 썼는지 볼 수 있습니다.",
                    "2.2.0: 같은 물건, 다른 크기: 예비에 규격을 설정해 큰 팩과 작은 팩을 구분할 수 있습니다.",
                    "가족 공간: 가족을 만들고 초대해 교체·보충을 함께 보고, 누가 했는지는 가족 활동에 남습니다",
                    "개인 공간 자동 동기화: Pro에서 켤 수 있으며, 휴대폰을 바꿔도 데이터를 이어서 쓸 수 있습니다",
                    "보관 위치에서 그곳의 물품을 바로 확인",
                    "물품에 사용 사진을 남길 수 있습니다(물품당 최대 3장)",
                    "개인 공간: 사용하는 장소나 상황에 따라 물품을 나누어 관리",
                    "유통기한 및 개봉 후 사용기한(PAO) 관리 지원",
                    "사용량 아이템 기록 시 사용 시간 조정 가능",
                    "앱 내 표시 언어 전환 기능"
                ]
            }
        ],
        bugs: [
            { statusCode: "done", status: "수정됨", text: "상태 화면에서 만료 알림 표시가 올바르지 않던 문제를 수정했습니다. 설정한 알림 일수도 화면과 알림에 일관되게 적용됩니다", version: "1.10.0", platforms: ["ios", "android"] },
            { statusCode: "done", status: "수정됨", text: "홈 화면 위젯에서 일부 물품 정보 표시가 불안정하던 문제 수정", version: "1.9.2", platforms: ["android"] },
            { statusCode: "done", status: "수정됨", text: "이미지 없이 물품을 생성한 경우, 나중에 편집으로 이미지를 추가할 수 없는 문제", version: "1.9.1", platforms: ["ios", "android"] },
            { statusCode: "done", status: "수정됨", text: "카테고리 태그를 조정할 수 없던 문제 수정", version: "1.9.0", platforms: ["ios", "android"] },
            { statusCode: "done", status: "수정됨", text: "번체 중국어(zh-Hant) 언어 설정에서 간헐적으로 영어가 표시되던 문제를 수정", version: "1.9.0", platforms: ["ios", "android"] },
            { statusCode: "done", status: "수정됨", text: "단위 중복 판단 관련 오류를 수정", version: "1.9.0", platforms: ["ios", "android"] },
            { statusCode: "done", status: "수정됨", text: "Android 홈 화면 위젯이 설정 후 간헐적으로 사라지던 문제를 수정", version: "1.8.1", platforms: ["android"] },
            { statusCode: "done", status: "수정됨", text: "Android에서 알림 권한이 정상적으로 켜지지 않고 푸시 알림을 받을 수 없던 문제를 수정", version: "1.8.1", platforms: ["android"] }
        ]
    }
};

// 介面翻譯字串 (UI translations)
const uiTranslations = {
    zh: {
        title: "最新動態 - 該換了吧 Swap It.",
        logoTitle: "該換了吧 Swap It.",
        pageTitle: "最新動態",
        pageSubtitle: "追蹤我們的最新消息與開發計畫",
        tabFaq: "常見問題",
        tabAnnouncements: "最新公告",
        tabRoadmap: "開發計畫",
        tabBugs: "已知問題",
        searchPlaceholder: "搜尋問題或關鍵字...",
        noFaqResults: "找不到相關的問題，請嘗試其他關鍵字",
        noFaqData: "目前還沒有建立常見問題",
        noAnnouncementsData: "目前沒有新公告",
        noRoadmapData: "目前沒有公開的開發計畫",
        noBugsData: "目前沒有已知的問題，系統一切正常！"
    },
    en: {
        title: "News & Updates - Swap It.",
        logoTitle: "Swap It.",
        pageTitle: "News & Updates",
        pageSubtitle: "Track our latest news and roadmap",
        tabFaq: "FAQ",
        tabAnnouncements: "Announcements",
        tabRoadmap: "Roadmap",
        tabBugs: "Known Issues",
        searchPlaceholder: "Search questions or keywords...",
        noFaqResults: "No relevant questions found. Please try other keywords.",
        noFaqData: "No FAQs added yet.",
        noAnnouncementsData: "No new announcements.",
        noRoadmapData: "No public roadmap available.",
        noBugsData: "No known issues. Everything is running smoothly!"
    },
    ja: {
        title: "最新情報 - Swap It.",
        logoTitle: "Swap It.",
        pageTitle: "最新情報",
        pageSubtitle: "最新ニュースと開発計画を確認します",
        tabFaq: "よくある質問",
        tabAnnouncements: "お知らせ",
        tabRoadmap: "開発計画",
        tabBugs: "既知の問題",
        searchPlaceholder: "質問やキーワードを検索...",
        noFaqResults: "関連する質問が見つかりませんでした。別のキーワードをお試しください。",
        noFaqData: "まだよくある質問は追加されていません。",
        noAnnouncementsData: "新しいお知らせはありません。",
        noRoadmapData: "公開されている開発計画はありません。",
        noBugsData: "現在、既知の問題はありません。システムは正常に稼働しています！"
    },
    ko: {
        title: "최신 업데이트 - Swap It.",
        logoTitle: "Swap It.",
        pageTitle: "최신 업데이트",
        pageSubtitle: "최신 뉴스 및 개발 계획을 확인하세요",
        tabFaq: "자주 묻는 질문",
        tabAnnouncements: "공지사항",
        tabRoadmap: "개발 계획",
        tabBugs: "알려진 문제",
        searchPlaceholder: "질문이나 키워드 검색...",
        noFaqResults: "관련 질문을 찾을 수 없습니다. 다른 키워드를 시도해 보세요.",
        noFaqData: "아직 등록된 자주 묻는 질문이 없습니다.",
        noAnnouncementsData: "새로운 공지사항이 없습니다.",
        noRoadmapData: "공개된 개발 계획이 없습니다.",
        noBugsData: "현재 알려진 문제가 없습니다. 시스템이 정상적으로 작동 중입니다!"
    }
};
