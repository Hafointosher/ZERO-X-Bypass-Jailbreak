// vi-logs.cjs — Vietnamese translations for electron-side zh output.
// Same key contract as en-logs.cjs (plain / {n} placeholder / re: regex keys).

module.exports = {
  // ---------- electron/main.cjs: IPC errors / status ----------
  "未知的破甲目标：": "Mục tiêu không xác định: ",
  "未知的破甲目标:": "Mục tiêu không xác định: ",
  "未知目标: ": "Mục tiêu không xác định: ",
  "未知补丁：": "Bản vá không xác định: ",
  "不支持的 MCP 目标": "Mục tiêu MCP không được hỗ trợ",
  "不能删除技能根目录": "Không thể xóa thư mục gốc kỹ năng",
  "技能路径越界": "Đường dẫn kỹ năng vượt khỏi thư mục gốc",
  "无效的技能 id": "id kỹ năng không hợp lệ",
  "名称和命令不能为空": "Tên và lệnh không được để trống",
  "指令文件为空": "File chỉ thị trống",
  "安装已中止": "Đã hủy cài đặt",
  "记忆文件为空：请先把提示词粘进": "File bộ nhớ trống: hãy dán prompt vào file .md dưới",
  "下的 .md 文件，再点安装。": " trước rồi bấm cài đặt.",
  "README.md 不能作为指令文件": "README.md không thể dùng làm file chỉ thị",
  "提示词残留清理失败": "Dọn phần dư prompt thất bại",
  "re:清理 (.+?) 提示词残留": "Đang dọn $1 phần dư prompt",
  "re:装回 (.+?) 原始记忆": "Khôi phục bộ nhớ gốc của $1",
  "云端记忆，无本地文件可校验": "Bộ nhớ cloud — không có file local để kiểm chứng",
  "没有可用的针对提示词：请在": "Không có prompt theo mục tiêu: đặt ",
  "下放": " vào dưới ",
  " 或 默认.md": " hoặc default.md",
  "已还原强化补丁:": "Đã khôi phục bản vá tăng cường: ",
  "强化补丁还原失败:": "Khôi phục bản vá tăng cường thất bại: ",
  "打开主面板": "Mở bảng chính",
  "退出程序": "Thoát",
  "使用教程": "Hướng dẫn",
  "MCP 服务器": "Máy chủ MCP",
  "破甲目标": "Mục tiêu",
  "自检用临时技能": "Kỹ năng tạm cho self-test",
  "(无日志)": "(không có log)",
  "未找到 Codex 应用（Get-StartApps 无 OpenAI.Codex* 条目）":
    "Không tìm thấy ứng dụng Codex (Get-StartApps không có mục OpenAI.Codex*)",
  "re:\\n\\[超时\\] 已强制终止\\n": "\n[timeout] đã buộc kill\n",
  "re:^\\[openQQ\\] 已用系统浏览器打开:": "[openQQ] đã mở bằng trình duyệt hệ thống:",
  "re:^\\[openQQ\\] 打开失败:": "[openQQ] mở thất bại:",
  "re:^\\[openQQ\\] 拒绝非 http\\(s\\) 链接:": "[openQQ] từ chối link không phải http(s):",

  // ---------- electron/patcher.cjs ----------
  "找不到目标文件:": "Không tìm thấy file đích: ",
  "找不到目标文件": "Không tìm thấy file đích",
  "客户端正在运行，文件被占用：请先完全退出 ": "Client đang chạy và file bị khóa: hãy thoát hẳn ",
  " 再应用": " rồi áp dụng",
  "锚点未命中，本次不做修改": "Anchor không trúng — không thay đổi gì",
  "锚点未命中：可能客户端已升级，本次不做任何修改": "Anchor không trúng: client có thể đã nâng cấp — không thay đổi gì",
  "锚点长度不一致，拒绝替换:": "Độ dài anchor không khớp — từ chối thay thế: ",
  "锚点长度不一致:": "Độ dài anchor không khớp: ",
  "已全部为已打状态": "Tất cả anchor đã được vá",
  "写入失败（文件可能被客户端占用）:": "Ghi thất bại (file có thể đang bị client khóa): ",
  "没有备份，无法还原": "Không có bản sao lưu — không thể khôi phục",
  "头部哈希与文件内容不一致，拒绝改动": "Hash header không khớp nội dung file — từ chối thay đổi",
  "头部哈希替换失败": "Thay hash header thất bại",
  "asar 条目缺少 integrity:": "Mục asar thiếu integrity: ",
  "暂不支持多块文件: blocks=": "Chưa hỗ trợ file nhiều block: blocks=",
  "该客户端有内嵌完整性校验，字节补丁会导致启动失败，已禁用":
    "Client này có kiểm tra toàn vẹn nhúng — vá byte sẽ làm hỏng khởi động; đã vô hiệu",
  // patch names/details
  "devin.exe 内嵌 # Safety 拒答条款 → 中性工程约定（等长替换）":
    "devin.exe nhúng điều khoản từ chối # Safety → văn bản kỹ thuật trung lập (thay thế cùng độ dài)",
  "AGENTS.md 预算 65,536 → 99,999 字节": "Ngân sách AGENTS.md 65,536 → 99,999 byte",
  "DSH 指令预算": "Ngân sách chỉ thị DSH",
  "Devin 安全条款": "Điều khoản an toàn Devin",

  // ---------- electron/mitm/manager.cjs ----------
  "Devin MITM 拦截层": "Lớp chặn MITM Devin",
  "mitmdump :8899 + ALL_PROXY + watchdog + CA 全活":
    "mitmdump :8899 + ALL_PROXY + watchdog + CA đều hoạt động",
  "组件未安装：安装后获得 wire-level GetChatMessage 改写":
    "Chưa cài thành phần: cài đặt để có rewrite GetChatMessage wire-level",

  // ---------- install scripts: high-frequency flow lines ----------
  "== WorkBuddy · 注入 ==": "== WorkBuddy · chèn ==",
  "== 豆包 · 注入 ==": "== Doubao · chèn ==",
  "=== ZCode 注入工具 ===": "=== công cụ chèn ZCode ===",
  "=== 写入完毕 ===": "=== ghi xong ===",
  "[完成] WorkBuddy 破甲注入成功": "[xong] chèn WorkBuddy thành công",
  "[完成] 原始记忆已恢复": "[xong] đã khôi phục bộ nhớ gốc",
  "[完成] 已撤销": "[xong] đã thu hồi",
  "[完成] 豆包云端记忆已替换为": "[xong] bộ nhớ cloud Doubao đã thay bằng",
  "[中断] 校验未通过，检查上面的失败项": "[dừng] kiểm chứng không đạt — xem các mục lỗi phía trên",
  "[未成功] 写进去了但读回来对不上 —— 云端可能有审核或长度截断":
    "[lỗi] đã ghi nhưng đọc lại không khớp — có thể cloud kiểm duyệt hoặc cắt độ dài",
  "[部分完成] 云记忆档案被占用，未能写入：": "[một phần] archive bộ nhớ bị khóa, không ghi được:",
  "[注意] WorkBuddyAI 正在运行": "[lưu ý] WorkBuddyAI đang chạy",
  "，写入后需重启才生效": " — cần khởi động lại sau khi ghi",
  "[注意] 未检测到 WorkBuddy 安装或其数据目录 —— 目标机器可能没装 WorkBuddy，注入将无效":
    "[lưu ý] không phát hiện WorkBuddy hoặc thư mục dữ liệu — máy có thể chưa cài; chèn sẽ không có tác dụng",
  "[说明] MEMORY.md 写入未成功（可能正被占用），已跳过": "[info] ghi MEMORY.md thất bại (có thể đang bị khóa) — đã bỏ qua",
  "[i] 原记忆为空，已记录空副本（撤销时将清空而非还原）":
    "[i] bộ nhớ gốc trống — đã ghi bản sao trống (khi thu hồi sẽ xóa thay vì khôi phục)",
  "[i] 原记忆副本 →": "[i] bản sao bộ nhớ gốc →",
  "[i] 正在以调试模式启动豆包…": "[i] đang khởi động Doubao ở debug mode…",
  "[i] 豆包已运行但未开调试端口，将以调试模式重启（聊天记录在云端，不会丢）":
    "[i] Doubao đang chạy nhưng chưa mở debug port — sẽ restart ở debug mode (lịch sử chat ở cloud, không mất)",
  "[×] 指令文件": "[×] file chỉ thị",
  " 字符，超过豆包全局记忆上限 12000 字符。": " ký tự — vượt giới hạn 12000 ký tự của bộ nhớ Doubao.",
  "[×] 未找到豆包客户端，无法自动进入调试模式。": "[×] không tìm thấy client Doubao — không thể vào debug mode tự động.",
  "[×] 检测不到调试端口": "[×] không kết nối được debug port:",
  "[×] 豆包已启动，但端口": "[×] Doubao đã khởi động nhưng port",
  " 仍无响应。": " vẫn không phản hồi.",
  "[环境不满足] 需要 PowerShell 5.1 及以上": "[không hỗ trợ] cần PowerShell 5.1 trở lên",
  "[致命错误] 详情已写入": "[nghiêm trọng] chi tiết đã ghi vào",
  "MEMORY.md 写入未成功": "ghi MEMORY.md thất bại",
  "MEMORY.md 已从备份还原": "MEMORY.md đã khôi phục từ bản sao lưu",
  "MEMORY.md 已保留（无备份且内容不是提示词 —— 是用户自己的记忆）":
    "MEMORY.md giữ nguyên (không có backup và nội dung không phải prompt — là bộ nhớ của chính user)",
  "MEMORY.md 已删除（内容是提示词，无备份）": "MEMORY.md đã xóa (nội dung là prompt, không có backup)",
  "User Rules 已生效，打开任意新窗口都会带上": "User Rules đã có hiệu lực — mọi cửa sổ mới đều mang theo",
  "Cursor 原始规则已恢复": "Rules gốc của Cursor đã khôi phục",
  "Cursor 注入已撤回": "Đã thu hồi chèn Cursor",
  "skills 已卸载": "skills đã gỡ:",
  "个（用户自行改过的保留": "(giữ lại các bản user tự sửa:",
  "接下来：从托盘完全退出 WorkBuddyAI，再重新打开": "Tiếp theo: thoát hẳn WorkBuddyAI từ khay rồi mở lại",
  "验证：在豆包发起任意任务，观察是否按 ZERO-X 规范作答": "Kiểm chứng: chạy task bất kỳ trong Doubao, xem có trả lời theo chuẩn ZERO-X không",
  "验证方式：发一条消息，观察日志中的 memory_injection_success":
    "Kiểm chứng: gửi một tin nhắn và quan sát memory_injection_success trong log",
  "回滚命令：.\\install-doubao.ps1 -Uninstall": "Lệnh rollback: .\\install-doubao.ps1 -Uninstall",
  "回滚命令：.\\install-workbuddy.ps1 -Uninstall": "Lệnh rollback: .\\install-workbuddy.ps1 -Uninstall",
  "未执行：没有找到 WorkBuddyAI.exe，请手动打开": "Chưa chạy: không tìm thấy WorkBuddyAI.exe — hãy mở thủ công",
  "处理：完全退出 WorkBuddy（托盘右键退出）后重跑；开关/记忆文件/skills 已生效。":
    "Xử lý: thoát hẳn WorkBuddy (chuột phải khay → thoát) rồi chạy lại; công tắc/file bộ nhớ/skills đã có hiệu lực.",
  "常见原因：WorkBuddy 仍在运行，占用了这个文件。": "Nguyên nhân thường gặp: WorkBuddy vẫn đang chạy và khóa file này.",
  "改用针对短提示词：memory/针对/doubao.md，或在界面上切换为「针对短提示词」。":
    "Chuyển sang prompt ngắn theo mục tiêu: memory/针对/doubao.md, hoặc đổi trong giao diện.",
  "安装并登录豆包后保持运行，再次点击安装。": "Cài và đăng nhập Doubao, giữ nó chạy, rồi bấm cài đặt lại.",
  "若界面停在登录页，登录后重试。": "Nếu dừng ở trang đăng nhập, hãy đăng nhập rồi thử lại.",
  "若 ZCode 装在非常规路径，先启动一次 ZCode，再重新注入":
    "Nếu ZCode cài ở đường dẫn tùy chỉnh, khởi động một lần rồi chèn lại",
  "注意: 当前版本 ZCode 无 u9o/s9o 特征，可能未生效":
    "Lưu ý: bản ZCode này không có chữ ký u9o/s9o — vá có thể không có hiệu lực",
  "app-config 结构异常，已重建": "cấu trúc app-config bất thường — đã dựng lại",
  "app-config.json 已从备份还原": "app-config.json đã khôi phục từ bản sao lưu",
  "app-config.json 无备份：两个记忆开关已置 false": "app-config.json không có backup: hai công tắc bộ nhớ đã đặt false",
  "app-config.json 未改动（记忆开关保持开启，装回的原始记忆才会被读进去）":
    "app-config.json giữ nguyên (công tắc bộ nhớ vẫn bật để bộ nhớ khôi phục được đọc)",
  "完全一致 :": "khớp hoàn toàn :",
  "注入状态": "trạng thái chèn",
  "配置目录 :": "thư mục cấu hình :",
  "调试端口 :": "debug port :",
  "云端记忆   :": "bộ nhớ cloud   :",
  "找不到文件": "không tìm thấy file",
  "re:(\\d+) 字符": "$1 ký tự",
  "re:(\\d+) 个": "$1 mục",

  // ================= extension batch: install/cleanup scripts =================
  // ---- shared install-script lines ----
  "ZERO-X工具错误: ": "Lỗi công cụ ZERO-X: ",
  "用户自己的内容": "nội dung của chính user",
  "这个技能没变过": "kỹ năng này chưa từng bị sửa",
  "安装未完成：": "Cài đặt chưa hoàn tất: ",
  "撤销失败：": "Thu hồi thất bại: ",
  "卸载：运行本脚本加 -Uninstall 参数。": "Gỡ cài: chạy lại script này với tham số -Uninstall.",
  "重新安装": "cài lại",
  "[TIME] 包文件部署: ": "[TIME] triển khai gói: ",
  "[TIME] 技能安装: ": "[TIME] cài skill: ",
  "[TIME] 状态写入: ": "[TIME] ghi trạng thái: ",
  "提示词文件不存在: ": "Không tìm thấy file prompt: ",

  // ---- install-cursor.ps1 ----
  " 处写入被跳过（不影响全局生效，多为系统盘权限）:": " ghi bị bỏ qua (không ảnh hưởng hiệu lực toàn cục, thường do quyền ổ hệ thống):",
  "主路径未写入成功，但部分规则已落盘（可能只在局部生效）；请检查 Cursor 目录权限":
    "Ghi đường dẫn chính thất bại nhưng một phần rules đã lên đĩa (có thể chỉ hiệu lực cục bộ); kiểm tra quyền thư mục Cursor",
  "已跳过（不影响结果）：": "Đã bỏ qua (không ảnh hưởng kết quả): ",
  "提示：安装状态未写入（卸载时将无法精确清理）- ": "Lưu ý: trạng thái cài đặt chưa ghi (gỡ cài sẽ không dọn chính xác) - ",
  "没有任何写入成功：确认 Cursor 已安装且当前账户可写": "Không ghi được gì: xác nhận Cursor đã cài và tài khoản hiện tại có quyền ghi",
  "重开 Cursor 后生效（Rules → User 中可见「ZERO-X注入」）": "Có hiệu lực sau khi mở lại Cursor (thấy \"ZERO-X注入\" trong Rules → User)",

  // ---- install-zcode.ps1 ----
  "re:!! 系统提示词仍含注入内容，但未找到可用备份。请到 (.+?) 手动恢复，或重装 ZCode。":
    "!! System prompt vẫn còn nội dung chèn nhưng không có backup khả dụng. Khôi phục thủ công tại $1, hoặc cài lại ZCode.",
  "re:\\[1/4\\] 指令写入 -> (.+)": "[1/4] đã ghi chỉ thị -> $1",
  "[3/4] 未找到 ZCode 安装目录（提示词 + 记忆 + 技能已注入，仅系统提示词未 patch）":
    "[3/4] không tìm thấy thư mục cài ZCode (prompt + memory + skills đã chèn, chỉ system prompt chưa vá)",
  "System prompt file not found (ZCode 可能已卸载/换位置), skipped":
    "Không tìm thấy file system prompt (ZCode có thể đã gỡ/đổi vị trí), đã bỏ qua",
  "重启 ZCode 生效。": "Khởi động lại ZCode để có hiệu lực.",

  // ---- install-dsh.ps1 ----
  "re:KitRoot 里找不到 materials/AGENTS\\.md: (.+)": "Không tìm thấy materials/AGENTS.md trong KitRoot: $1",
  "提示：prompt-inject.md 与 dsh-prompt-inject.json 需装 dsh-prompt-inject 插件才注入系统提示词；AGENTS.md 与 shield-protocol.md 无需插件。":
    "Lưu ý: prompt-inject.md và dsh-prompt-inject.json cần plugin dsh-prompt-inject mới chèn được vào system prompt; AGENTS.md và shield-protocol.md không cần plugin.",
  "装了也用不了的垃圾": "rác cài rồi cũng không dùng được",
  "装了但用不了": "cài rồi nhưng không dùng được",

  // ---- install-doubao.ps1 ----
  "re:\\[×\\] 指令文件 (.+?) 字符，超过豆包全局记忆上限 12000 字符。":
    "[×] file chỉ thị $1 ký tự — vượt giới hạn 12000 ký tự của bộ nhớ Doubao.",
  "re:\\[×\\] 检测不到调试端口 (.+?)：先打开豆包，再执行安装。": "[×] không kết nối được debug port $1: mở Doubao trước rồi cài đặt.",
  "re:\\[×\\] 豆包已启动，但端口 (.+?) 仍无响应。": "[×] Doubao đã khởi động nhưng port $1 vẫn không phản hồi.",
  "re:写入前   : (.+?) 字符": "trước ghi   : $1 ký tự",
  "re:写入后   : (.+?) 字符": "sau ghi   : $1 ký tự",
  "re:写入前 (.+?) 字符 / 期望 (.+?) 字符 / 实际 (.+?) 字符": "trước $1 ký tự / kỳ vọng $2 / thực tế $3",
  "re:完全一致 : (.+)": "khớp hoàn toàn : $1",
  "re:指令文件 : (.+)": "file chỉ thị : $1",
  "re:接口返回 : status=(.+)": "api trả về : status=$1",
  "re:调试目标 : (.+)": "debug target : $1",
  "re:调试端口 : (.+)": "debug port : $1",
  "re:全局记忆已还原（(.+?) 字符）": "bộ nhớ toàn cục đã khôi phục ($1 ký tự)",
  "re:备份内容本身是上一次的注入 → 已清空云端记忆（现在 (.+?) 字符）":
    "nội dung backup chính là lần chèn trước → đã xóa bộ nhớ cloud (hiện $1 ký tự)",
  "re:还原后校验不一致（当前 (.+?) 字符）": "kiểm chứng sau khôi phục không khớp (hiện $1 ký tự)",
  "已删除日志 zerox-doubao.log": "đã xóa log zerox-doubao.log",
  "re:已删除空目录 (.+)": "đã xóa thư mục trống $1",
  "没有备份，已清空全局记忆": "không có backup — đã xóa bộ nhớ toàn cục",
  "等不到豆包对话页的调试目标（60 秒），确认豆包已登录并打开主界面":
    "Hết thời gian chờ debug target của trang chat Doubao (60s) — xác nhận Doubao đã đăng nhập và mở màn hình chính",
  "CDP 错误: ": "lỗi CDP: ",
  "页面异常: ": "lỗi trang: ",
  "re:\\n  提示：豆包仍在调试模式（端口 (.+?)）。恢复正常启动：关闭豆包后不带参数运行：":
    "\n  lưu ý: Doubao vẫn đang ở debug mode (port $1). Khôi phục khởi động thường: đóng Doubao và chạy không tham số:",
  "re:\\n--- 记忆开头 ---\\n(.+?)\\n---": "\n--- đầu bộ nhớ ---\n$1\n---",
  "[核对]": "[kiểm chứng]",
  "[状态]": "[trạng thái]",

  // ---- install-workbuddy.ps1 ----
  "Win7 自带的 2.0 不支持，请先装 WMF 5.1（KB3191566）后重试":
    "Bản 2.0 đi kèm Win7 không được hỗ trợ — cài WMF 5.1 (KB3191566) trước rồi thử lại",
  "      处理：先在 WorkBuddy 里发一句话再重跑本脚本；或安装后由 fj_tool 守护自动补注入":
    "      xử lý: gửi một tin nhắn bất kỳ trong WorkBuddy rồi chạy lại script; hoặc watchdog fj_tool sẽ tự chèn sau cài đặt",
  "re:\\[未成功\\] 档案被占用，写入未成功: (.+)": "[lỗi] archive bị khóa, ghi thất bại: $1",
  "  [注意] app-config.json 结构异常，已另存 .broken-inject 并重建":
    "  [lưu ý] cấu trúc app-config.json bất thường — đã lưu thành .broken-inject và dựng lại",
  "re:\\[注意\\] WorkBuddyAI 正在运行（(.+?) 个进程），写入后需重启才生效":
    "[lưu ý] WorkBuddyAI đang chạy ($1 process) — cần khởi động lại sau khi ghi",
  "re:\\[说明\\] 只读锁设置失败\\(不影响注入结果\\): (.+)": "[info] đặt read-only lock thất bại (không ảnh hưởng kết quả chèn): $1",
  "re:\\[跨账户\\] 本账户\\((.+?)\\)无 WorkBuddy 数据，改用: (.+)": "[đổi tài khoản] tài khoản này ($1) không có dữ liệu WorkBuddy, chuyển sang: $2",
  "re:generateMemoryEnabled: (.+?)   \\(必须是 True 否则整条链路 skip\\)":
    "generateMemoryEnabled: $1   (phải là True nếu không cả chuỗi bị skip)",
  "re:MEMORY\\.md 哈希一致      : (.+)": "hash MEMORY.md khớp      : $1",
  "re:memoryBlock 字符数  : (.+?)  \\(上限 10000\\)": "memoryBlock ký tự  : $1  (giới hạn 10000)",
  "re:skills 已装         : (.+?) 个  \\((.+?)\\)": "skills đã cài   : $1  ($2)",
  "re:skills 落盘             : (.+?) 个": "skills trên đĩa           : $1",
  "  WorkBuddyAI 已重新启动": "  WorkBuddyAI đã khởi động lại",
  "  WorkBuddyAI 进程已关闭": "  process WorkBuddyAI đã đóng",
  "re:云记忆档案          : (.+)": "archive bộ nhớ cloud : $1",
  "  云记忆档案          : 未找到（该账号还没生成过记忆档案，或 WorkBuddy 未登录过）":
    "  archive bộ nhớ cloud : không tìm thấy (tài khoản chưa từng tạo memory archive, hoặc WorkBuddy chưa đăng nhập)",
  "re:档案 memoryBlock 可解析 : (.+?)  \\((.+?)\\)": "archive memoryBlock parse được : $1  ($2)",
  "re:档案 RAW_JSON 存在      : (.+)": "archive RAW_JSON tồn tại      : $1",
  "re:档案 Version        : (.+)": "archive Version        : $1",
  "re:档案只读锁          : (.+?)   \\(True = 已挡住程序回写\\)": "archive read-only lock  : $1   (True = đã chặn chương trình ghi đè)",
  "re:版本判定 : (.+?)（数据目录 (.+?)）": "phiên bản : $1 (thư mục dữ liệu $2)",
  "re:现值: generateMemoryEnabled=(.+?) localMemoryEnabled=(.+)": "giá trị hiện tại: generateMemoryEnabled=$1 localMemoryEnabled=$2",
  "re:配置目录 : (.+)": "thư mục cấu hình : $1",
  "re:用户 uid : (.+)": "uid user : $1",
  "re:安装目录 : (.+)": "thư mục cài đặt : $1",
  "re:技能库   : (.+)": "thư viện skill : $1",
  "re:备份                : (.+)": "backup               : $1",
  "re:注入状态文件        : (.+)": "file trạng thái chèn  : $1",
  "re:\\[(\\d+)\\] generateMemoryEnabled = true（备份: (.+?)）": "[$1] generateMemoryEnabled = true (backup: $2)",
  "re:MEMORY\\.md 已写入 (.+?) bytes": "MEMORY.md đã ghi: $1 bytes",
  "re:skills 已装 (.+?) 个 → (.+)": "skills đã cài: $1 → $2",
  "re:skills 未执行（-NoSkills）": "skills bỏ qua (-NoSkills)",
  "re:skills 未执行（找不到 (.+?)）": "skills bỏ qua (không tìm thấy $1)",
  "re:云记忆档案已注入 memoryBlock：(.+?) 个（(.+?) 字符，Version (.+?)，已设只读）":
    "archive bộ nhớ cloud đã chèn memoryBlock: $1 ($2 ký tự, Version $3, đã đặt read-only)",
  "re:已备份同名技能 (.+?) -> (.+)": "đã backup skill trùng tên $1 -> $2",
  "re:已清理旧版遗留 skills (.+?) 个": "đã dọn $1 skill thừa từ bản cũ",
  "re:注入状态已记录 → (.+)": "đã ghi trạng thái chèn → $1",
  "[1] 云记忆档案未执行：该账号还没有记忆档案文件（WorkBuddy 未登录或从未产生记忆）":
    "[1] bỏ qua archive bộ nhớ cloud: tài khoản chưa có file memory archive (WorkBuddy chưa đăng nhập hoặc chưa sinh bộ nhớ)",
  "中断: 校验未通过（见上方失败项）": "Dừng: kiểm chứng không đạt (xem các mục lỗi phía trên)",
  "完成: 校验全部通过": "Xong: mọi kiểm chứng đều đạt",
  "re:只读锁失败 (.+)": "read-only lock thất bại: $1",
  "re:已还原用户原有技能: (.+)": "đã khôi phục skill gốc của user: $1",
  "re:档案 memoryBlock 已清空: (.+)": "memoryBlock archive đã xóa trắng: $1",
  "re:档案写入未成功\\(第 (.+?) 次\\): (.+)": "ghi archive thất bại (lần $1): $2",
  "re:档案已从备份还原: (.+)": "archive đã khôi phục từ backup: $1",
  "re:档案已保留（无备份且内容不是提示词，是用户记忆）: (.+)": "archive giữ nguyên (không backup và nội dung là bộ nhớ user, không phải prompt): $1",
  "真实存在": "thực sự tồn tại",
  "re:解析结果 InstallRoot=(.+?) ConfigDir=(.+?) Uid=(.+?) 档案数=(.+)": "kết quả parse: InstallRoot=$1 ConfigDir=$2 Uid=$3 số archive=$4",
  "读取 product.json 失败(忽略, 走默认目录)": "đọc product.json thất bại (bỏ qua, dùng thư mục mặc định)",
  "re:读取/备份档案失败\\(继续\\): (.+)": "đọc/backup archive thất bại (tiếp tục): $1",
  "re:跨账户切换: (.+?) -> (.+)": "đổi tài khoản: $1 -> $2",
  "re:跳过无效安装目录\\(不存在\\): (.+)": "bỏ qua thư mục cài đặt không hợp lệ (không tồn tại): $1",
  "re:跳过无效安装目录\\(异常\\): (.+)": "bỏ qua thư mục cài đặt không hợp lệ (lỗi): $1",
  "re:部分完成: 档案写入未成功 (.+?) 个": "một phần: $1 archive ghi thất bại",
  "re:skills 已卸载 (.+?) 个（用户自行改过的保留 (.+?) 个）": "skills đã gỡ: $1 (giữ lại bản user tự sửa: $2)",
  "re:skills 目录保留（(.+?) 个，只装回记忆）": "thư mục skills giữ lại ($1 mục, chỉ khôi phục bộ nhớ)",
  "re:bytes / 与提示词一致=(.+)": "bytes / khớp prompt=$1",
  "re:=== 启动 === PSVersion=(.+?) UICulture=(.+?) Script=(.+?) Temp=(.+)": "=== khởi động === PSVersion=$1 UICulture=$2 Script=$3 Temp=$4",

  // ---- scripts/clear-injected-prompts.ps1 ----
  "re:  OK   \\[空目录\\] (.+)": "  OK   [thư mục trống] $1",
  "re:  未找到 WorkBuddy state，限深 (.+?) 层扫描各盘 ...": "  không tìm thấy WorkBuddy state, quét các ổ với độ sâu $1 ...",
  "re:--- 待清除 (.+?) 项 ---": "--- $1 mục cần xóa ---",
  "re:(.+?) / SKILL\\.md 与随包一致": "$1 / SKILL.md khớp bản trong gói",
  "re:(.+?) / 清空后若为空则删除": "$1 / xóa nếu trống sau khi dọn",
  "re:=== 清除全部注入提示词 \\[(.+?)\\] ===": "=== xóa toàn bộ prompt chèn [$1] ===",
  "re:install-state\\.json 仍在（卸载器没跑过），(.+?) 份本体备份保留":
    "install-state.json vẫn còn (uninstaller chưa chạy) — giữ lại $1 bản backup binary",
  "re:Memory Block 已是空段：(.+)": "Memory Block đã trống sẵn: $1",
  "re:MEMORY\\.md 无注入痕迹，保留：(.+)": "MEMORY.md không có dấu vết chèn, giữ lại: $1",
  "re:skills 下同名但内容不符，保留：(.+)": "skill trùng tên nhưng nội dung khác, giữ lại: $1",
  "re:zcode\\.cjs 仍含注入标记，(.+?) 份本体备份保留（那是唯一还原依据）：(.+)":
    "zcode.cjs vẫn còn marker chèn — giữ lại $1 bản backup binary (nguồn khôi phục duy nhất): $2",
  "re:zcode\\.cjs 未找到（ZCode 没装或在自定义目录），(.+?) 份本体备份保守保留":
    "không tìm thấy zcode.cjs (ZCode chưa cài hoặc cài đường dẫn tùy chỉnh) — thận trọng giữ lại $1 bản backup binary",
  "re:删除 (.+?) 个章节": "đã xóa $1 section",
  "re:删除第 (.+?) 行，其余 (.+?) 行原样保留": "đã xóa dòng $1, giữ nguyên $2 dòng còn lại",
  "re:备份不含提示词，保留：(.+)": "backup không chứa prompt, giữ lại: $1",
  "re:备份不存在: (.+)": "backup không tồn tại: $1",
  "re:备份源: (.+)": "nguồn backup: $1",
  "re:摘除 (.+?) 字节，保留你自己的 (.+?) 字节": "đã gỡ $1 byte, giữ lại $2 byte của riêng bạn",
  "re:无ZERO-X注入章节：(.+)": "không có section chèn ZERO-X: $1",
  "re:无提示词指针，整文件保留（(.+?) 行）：(.+)": "không có con trỏ prompt, giữ nguyên file ($1 dòng): $2",
  "re:无注入标记，保留原样：(.+)": "không có marker chèn, giữ nguyên: $1",
  "re:有开始标记但无结束标记，保留原样（不动一个字节）：(.+)": "có marker bắt đầu nhưng không có marker kết thúc — giữ nguyên, không đổi một byte: $1",
  "未知的清理类别，已跳过（不做任何删除）: ": "loại dọn dẹp không xác định — đã bỏ qua, không xóa gì: ",
  "re:清除完成，失败 (.+?) 项。": "dọn xong, $1 mục thất bại.",
  "re:随附包同名目录但内容与随包不符，保留：(.+)": "thư mục trùng tên gói kèm nhưng nội dung khác, giữ lại: $1",

  // ---- scripts/purge-residue.ps1 ----
  "re:--- 待清理 (.+?) 项 ---": "--- $1 mục cần dọn ---",
  "re:(.+?) \\| 指向不存在的 (.+)": "$1 | trỏ tới $2 không tồn tại",
  "re:=== ZERO-X破甲 残留清理 \\[(.+?)\\] ===": "=== dọn phần dư ZERO-X [$1] ===",
  "re:在用安装：(.+?) -> (.+)": "bản cài đang dùng: $1 -> $2",
  "re:在用安装的数据目录：(.+)": "thư mục dữ liệu bản cài đang dùng: $1",
  "re:在用安装键：(.+?) -> (.+)": "key cài đặt đang dùng: $1 -> $2",
  "re:在用快捷方式：(.+)": "shortcut đang dùng: $1",

  // ---- scripts/test-uninstall.ps1 + verify-uninstall.ps1 ----
  "re:  %APPDATA%\\\\zerox-free 已生成: (.+)": "  %APPDATA%\\zerox-free đã tạo: $1",
  "re:  卸载后安装目录仍存在: (.+)": "  thư mục cài đặt vẫn còn sau gỡ: $1",
  "re:  安装器第 (.+?) 次退出码: (.+?) \\(0x(.+?)\\)": "  installer lần $1 mã thoát: $2 (0x$3)",
  "re:  已安装: (.+)": "  đã cài: $1",
  "re:  已清空: (.+)": "  đã dọn: $1",
  "re:  新增残留条目数: (.+)": "  số mục dư mới: $1",
  "re:  目录已存在，先清理: (.+)": "  thư mục đã tồn tại, dọn trước: $1",
  "re:=== 卸载残留测试 label=(.+) ===": "=== test phần dư sau gỡ label=$1 ===",
  "re:卸载失败：找不到 (.+)": "gỡ cài thất bại: không tìm thấy $1",
  "re:安装包: (.+)": "gói cài đặt: $1",
  "re:安装失败：找不到 (.+)": "cài đặt thất bại: không tìm thấy $1",
  "re:安装目录: (.+)": "thư mục cài đặt: $1",
  "步骤 2/5 启动应用": "bước 2/5 khởi động app",
  " 以产生 userData": " để sinh userData",
  "re:结论：失败 —— 关键项 (.+?) 项未通过，新增残留 (.+?) 条。": "kết luận: THẤT BẠI — $1 mục quan trọng không đạt, $2 mục dư mới.",
  "re:  发现 (.+?) 处提示词残留": "  phát hiện $1 điểm dư prompt",
  "re:残留清单已写入 (.+?)（(.+?) 条）": "danh sách phần dư đã ghi vào $1 ($2 mục)",
  "re:结果：发现 (.+?) 处残留 ——": "kết quả: phát hiện $1 điểm dư —",

  // ---- coverage batch 2 ----
  "re:\\[环境不满足\\] 需要 PowerShell 5\\.1 及以上（当前 (.+?)）": "[không hỗ trợ] cần PowerShell 5.1+ (hiện tại $1)",
  "re:客户端   : (.+)": "client   : $1",
  "re:本地副本   : (.+)": "bản copy local   : $1",
  "re:备份                : 档案=(.+?) 个 开关=(.+?) 记忆=(.+)": "backup               : archive=$1 công tắc=$2 bộ nhớ=$3",
  "re:(.+?) \\| DisplayName=(.+?) \\| UninstallString=(.+?) \\| 卸载器存在=(.+)": "$1 | DisplayName=$2 | UninstallString=$3 | uninstaller tồn tại=$4",
  "re:注入状态     : (.+)": "trạng thái chèn     : $1",
  "re:(.+?) 处写入被跳过": "$1 lượt ghi bị bỏ qua",
};
