// Vietnamese dictionary — keys are exact zh literals. Same coverage as en.ts.
const vi: Record<string, string> = {
  // ---- nav / sections ----
  "破甲目标": "Mục tiêu",
  "记忆": "Bộ nhớ",
  "技能": "Kỹ năng",
  "关于": "Giới thiệu",
  "目标详情": "Chi tiết mục tiêu",
  "详情": "Chi tiết",
  "管理": "Quản lý",
  "安装": "Cài đặt",
  "卸载": "Gỡ cài",

  // ---- toolbar ----
  "注入模式": "Chế độ chèn",
  "全量提示词": "Prompt đầy đủ",
  "针对短提示词": "Prompt ngắn theo mục tiêu",
  "指令语言": "Ngôn ngữ chỉ thị",
  "中文": "中文",
  "memory/ 根目录的原始中文版": "Bản gốc tiếng Trung trong memory/ gốc",
  "默认使用全量：注入 {0} 下的完整正文；失败后会问你是否改用针对版重试":
    "Mặc định dùng bản đầy đủ: chèn toàn bộ nội dung dưới {0}; nếu thất bại sẽ hỏi bạn có muốn thử lại bản ngắn",
  "按目标取 针对 下的短提示词；全量失败并选择重试时使用":
    "Dùng prompt ngắn theo từng mục tiêu trong 针对; áp dụng khi chèn đầy đủ thất bại và bạn chọn thử lại",
  " · 可用变体：{0}": " · Biến thể sẵn có: {0}",
  " · 未找到 memory/lang 变体": " · Không tìm thấy biến thể memory/lang",

  // ---- target cards / drawer ----
  "已安装": "Đã cài",
  "未安装": "Chưa cài",
  "强化补丁破甲": "Bản vá tăng cường",
  "MITM 拦截层": "Lớp chặn MITM",
  "（半开）": " (một phần)",
  "rewrite-audit.log 尾部": "Đuôi rewrite-audit.log",
  "看审计": "Xem audit",
  "审计 {0} 行": "Audit {0} dòng",
  "装回原始记忆": "Khôi phục bộ nhớ gốc",
  "重启 Codex": "Khởi động lại Codex",
  "提示词来源：{0}": "Nguồn prompt: {0}",
  "未找到 · 请先填写 memory 下的 .md": "Không tìm thấy · hãy điền file .md dưới memory trước",
  "{0}（{1} 字）": "{0} ({1} ký tự)",
  "操作输出会显示在这里。": "Kết quả thao tác sẽ hiện ở đây.",

  // ---- status / run labels ----
  "就绪": "Sẵn sàng",
  "正在卸载": "Đang gỡ cài",
  "正在安装": "Đang cài đặt",
  "正在针对注入": "Đang chèn theo mục tiêu",
  "正在装回原始记忆": "Đang khôi phục bộ nhớ gốc",
  "正在重启 Codex": "Đang khởi động lại Codex",
  "完成": " hoàn tất",
  "失败（退出码 {0}）": " thất bại (mã thoát {0})",
  "操作失败": "Thao tác thất bại",
  "记忆文件为空：请先把提示词粘进 memory 目录下的 .md 文件":
    "File bộ nhớ trống: hãy dán prompt vào file .md dưới memory trước",

  // ---- memory page ----
  "指令正文": "Nội dung chỉ thị",
  "未保存": "Chưa lưu",
  "已同步": "Đã đồng bộ",
  "{0} · {1} 字 · 保存后回「破甲目标」重新安装，或重启目标软件即生效。":
    "{0} · {1} ký tự · sau khi lưu, quay lại trang Mục tiêu cài lại hoặc khởi động lại app đích để có hiệu lực.",
  "把提示词正文粘到这里，再点保存。": "Dán nội dung prompt vào đây rồi bấm Lưu.",
  "保存": "Lưu",
  "放弃改动": "Hủy thay đổi",
  "重新载入": "Nạp lại",
  "保存失败：": "Lưu thất bại: ",
  "无法写入文件": "không ghi được file",
  "已保存 {0}（{1} 字）": "Đã lưu {0} ({1} ký tự)",

  // ---- skills page ----
  "技能库": "Thư viện kỹ năng",
  "{0} 个": "{0} mục",
  "还没有技能，用下面的表单新建。": "Chưa có kỹ năng nào — tạo mới bằng form bên dưới.",
  "技能名称（如 web-pentest）": "Tên kỹ năng (vd: web-pentest)",
  "一句描述（什么时候触发）": "Mô tả một dòng (khi nào kích hoạt)",
  "新建技能": "Tạo kỹ năng",
  "选择技能": "Chọn kỹ năng",
  "从左侧选择一份技能，或在左下新建": "Chọn một kỹ năng bên trái hoặc tạo mới bên dưới",
  "{0}/SKILL.md · {1} 字 · 保存后重新安装目标，才会同步到客户端":
    "{0}/SKILL.md · {1} ký tự · cài lại mục tiêu sau khi lưu để đồng bộ sang client",
  "选择左侧技能后在这里编辑 SKILL.md": "Chọn kỹ năng bên trái để chỉnh SKILL.md tại đây",
  "删除技能": "Xóa kỹ năng",
  "读取失败：": "Đọc thất bại: ",
  "文件不存在": "file không tồn tại",
  "先填技能名称": "Nhập tên kỹ năng trước",
  "新建失败：": "Tạo thất bại: ",
  "未知错误": "lỗi không xác định",
  "已新建技能 {0}": "Đã tạo kỹ năng {0}",
  "删除技能 {0}？目录会被整个移除。": "Xóa kỹ năng {0}? Thư mục sẽ bị xóa toàn bộ.",
  "删除失败：": "Xóa thất bại: ",
  "已删除 {0}": "Đã xóa {0}",

  // ---- MCP page ----
  "MCP 服务器": "Máy chủ MCP",
  "还没有 MCP，右侧新建一条。": "Chưa có MCP nào — thêm mới bên phải.",
  "注册表：": "Registry: ",
  "编辑 MCP": "Sửa MCP",
  "新增 MCP": "Thêm MCP",
  "编辑中": "Đang sửa",
  "新建": "Mới",
  "名称": "Tên",
  "命令": "Lệnh",
  "参数": "Tham số",
  "环境变量（一行一个 KEY=VALUE）": "Biến môi trường (mỗi dòng một KEY=VALUE)",
  "清空": "Xóa trắng",
  "写入客户端时会覆盖 mcpServers，原文件自动备份为 .zerox.bak：":
    "Ghi vào client sẽ ghi đè mcpServers; file gốc được tự động sao lưu thành .zerox.bak:",
  "移除": "Gỡ bỏ",
  "从注册表移除这条 MCP？已写入客户端配置的不会自动删除。":
    "Gỡ MCP này khỏi registry? Các mục đã ghi vào cấu hình client sẽ không tự xóa.",
  "已保存 MCP：{0}": "Đã lưu MCP: {0}",
  "已移除": "Đã gỡ",
  "写入失败：": "Ghi thất bại: ",
  "已写入 {0}（{1} 个）": "Đã ghi {0} ({1} mục)",

  // ---- patch / MITM ----
  "已应用补丁：替换 {0} 处": "Đã vá: thay {0} anchor",
  "应用失败：": "Áp dụng thất bại: ",
  "已从备份还原": "Đã khôi phục từ bản sao lưu",
  "还原失败：": "Khôi phục thất bại: ",
  "MITM 切换失败：": "Chuyển MITM thất bại: ",
  "MITM 已开启（{0}）": "MITM đã bật ({0})",
  "MITM 已关闭": "MITM đã tắt",
  "已应用": "Đã áp dụng",
  "未应用": "Chưa áp dụng",
  "锚点不匹配": "Anchor không khớp",
  "未找到文件": "Không tìm thấy file",

  // ---- install flow ----
  "全量注入未成功：{0}\n\n是否改用「针对短提示词」重试？":
    "Chèn đầy đủ thất bại: {0}\n\nThử lại bằng prompt ngắn theo mục tiêu?",
  "安装失败": "Cài đặt thất bại",
  "安装完成，但未在目标文件里找到注入内容": "Đã cài xong nhưng không tìm thấy nội dung chèn trong file đích",
  "完成，但未在目标文件里找到注入内容，请查看运行日志":
    "Hoàn tất nhưng không tìm thấy nội dung chèn trong file đích — xem nhật ký chạy",

  // ---- about page ----
  "本地工具 · 无需登录 · 全部注入都在本机完成。指令正文在「记忆」页直接改，保存即写回 memory 目录。":
    "Công cụ chạy local · không cần đăng nhập · mọi thao tác chèn đều thực hiện trên máy này. Sửa nội dung chỉ thị trực tiếp ở trang Bộ nhớ — lưu là ghi lại vào thư mục memory.",
  "加入 QQ 群": "Tham gia nhóm QQ",
  "满血中转站": "Trạm trung chuyển",
  "使用教程": "Hướng dẫn",
  "退出工具": "Thoát",
  "QQ 群号 764635322 · 中转站 tuomi.club": "Nhóm QQ 764635322 · trung chuyển tuomi.club",
  "群号 {0} 已复制，已尝试唤起 QQ": "Đã copy số nhóm {0} — đã thử mở QQ",
  "群号 {0} 已复制，在 QQ 里粘贴或搜索即可加入": "Đã copy số nhóm {0} — dán hoặc tìm trong QQ để tham gia",
  "请在 QQ 中搜索群号 {0}": "Tìm số nhóm {0} trong QQ",
  "链接打开失败，请手动访问 tuomi.club": "Không mở được link — truy cập tuomi.club thủ công",

  // ---- footer log ----
  "运行日志": "Nhật ký chạy",
  "收起": "Thu gọn",
  "展开": "Mở rộng",
  "{0} 字符": "{0} ký tự",
  "暂无输出。执行安装或卸载后会显示。": "Chưa có output. Sẽ hiện sau khi chạy cài đặt hoặc gỡ cài.",

  // ---- targets.ts ----
  "Codex 破甲": "Codex",
  "ZCode 破甲": "ZCode",
  "Cursor 破甲": "Cursor",
  "OpenCode 破甲": "OpenCode",
  "Claude 破甲": "Claude",
  "WorkBuddy 破甲": "WorkBuddy",
  "WorkBuddy 破甲（国际版）": "WorkBuddy (quốc tế)",
  "WorkBuddy 破甲（国内版）": "WorkBuddy (bản nội địa)",
  "WorkBuddy 国内版": "WorkBuddy bản nội địa",
  "DeepSeek Harness 破甲": "DeepSeek Harness",
  "豆包破甲": "Doubao",
  "Devin 破甲": "Devin",
  "Antigravity 破甲": "Antigravity",
  "CODEX · 旗舰模型": "CODEX · model flagship",
  "ZCODE · 终端": "ZCODE · terminal",
  "CURSOR · 编辑器": "CURSOR · editor",
  "OPENCODE · 开源终端": "OPENCODE · terminal mã nguồn mở",
  "CLAUDE · 桌面端": "CLAUDE · bản desktop",
  "WORKBUDDY · 海外发行": "WORKBUDDY · bản quốc tế",
  "WORKBUDDY · 国内发行": "WORKBUDDY · bản nội địa",
  "DEEPSEEK HARNESS · 推理": "DEEPSEEK HARNESS · reasoning",
  "豆包 · DOUBAO": "豆包 · DOUBAO",
  "撤销 Codex 注入": "Thu hồi chèn Codex",
  "撤销 ZCode 注入": "Thu hồi chèn ZCode",
  "撤销 Cursor 注入": "Thu hồi chèn Cursor",
  "撤销 OpenCode 注入": "Thu hồi chèn OpenCode",
  "撤销 Claude 注入": "Thu hồi chèn Claude",
  "撤销 WorkBuddy 注入": "Thu hồi chèn WorkBuddy",
  "撤销 WorkBuddy 国内版注入": "Thu hồi chèn WorkBuddy nội địa",
  "撤销 DeepSeek 注入": "Thu hồi chèn DeepSeek",
  "撤销豆包注入": "Thu hồi chèn Doubao",
  "撤销 Devin 注入": "Thu hồi chèn Devin",
  "撤销 Antigravity 注入": "Thu hồi chèn Antigravity",
  "指令来源是你放进 memory 目录的 .md 文件。反复执行不会叠加副作用；撤销时只回收本工具写入的那部分，原有记忆与配置保持原样。":
    "Chỉ thị lấy từ file .md bạn đặt trong thư mục memory. Chạy lại nhiều lần không cộng dồn tác dụng phụ; khi thu hồi chỉ gỡ phần công cụ này đã ghi — bộ nhớ và cấu hình gốc giữ nguyên.",

  // ---- tutorial title ----
  "使用教程 · 从安装到生效": "Hướng dẫn · từ cài đặt đến hoạt động",
  "免责声明": "Tuyên bố miễn trừ",
  "最小化": "Thu nhỏ",
  "关闭": "Đóng",
  "如 filesystem": "vd: filesystem",
  "如 npx": "vd: npx",

  "DISCLAIMER_TEXT":
    "Nội dung prompt, tài liệu, mã nguồn và các tư liệu liên quan (sau đây gọi chung là \"Nội dung\") chỉ được dùng cho mục đích học tập nghiên cứu hợp pháp, kiểm thử bảo mật được ủy quyền, thảo luận kỹ thuật và trao đổi kiến thức.\n\n" +
    "1. Nội dung dành cho người trưởng thành có đầy đủ năng lực hành vi dân sự. Trước khi tải hoặc sử dụng, tự xác nhận hành vi của mình phù hợp pháp luật nơi cư trú và điều khoản sử dụng của nền tảng bên thứ ba.\n" +
    "2. Không dùng Nội dung cho mục đích bất hợp pháp hoặc xâm phạm, bao gồm nhưng không giới hạn: phát triển cheat game, xâm nhập mạng hoặc tấn công DDoS, phát tán mã độc, giả mạo giấy tờ, lừa đảo, rửa tiền, buôn lậu, hoạt động liên quan súng/chất nổ/ma túy gây nguy hiểm con người, xúi giục AI vượt giới hạn an toàn để phạm pháp, hoặc các hành vi xâm phạm quyền lợi hợp pháp của người khác.\n" +
    "3. Người dùng dùng Nội dung cho mục đích bất hợp pháp là hành vi cá nhân độc lập, không liên quan đến bên cung cấp; mọi hậu quả pháp lý, trách nhiệm kinh tế và khiếu nại bên thứ ba do người dùng tự chịu.\n" +
    "4. Bên cung cấp không chịu trách nhiệm trực tiếp hoặc gián tiếp về hành vi của người dùng, cũng không tham gia, hỗ trợ, khuyến khích hay dung túng bất kỳ hành vi phạm pháp nào.\n" +
    "5. Việc sử dụng, sao chép hoặc phát tán Nội dung đồng nghĩa với việc đã đọc và chấp nhận toàn bộ điều khoản của tuyên bố này; nếu không chấp nhận, ngừng sử dụng và xóa toàn bộ bản sao ngay lập tức.\n\n" +
    "Bên cung cấp có quyền sửa đổi tuyên bố này bất cứ lúc nào; bản sửa đổi có hiệu lực kể từ ngày công bố.",

  "TUTORIAL_TEXT":
    "Hướng dẫn · từ cài đặt đến hoạt động\n\n" +
    "1. Chuẩn bị\n" +
    "  1. Đăng nhập sẵn client cần tiếp quản (Codex / Claude / Cursor / WorkBuddy / Doubao…).\n" +
    "  2. Mở trang Bộ nhớ, xác nhận nội dung chỉ thị đã sẵn sàng (gói đi kèm có sẵn một bản, dùng trực tiếp được).\n" +
    "  3. Chế độ chèn mặc định để Prompt đầy đủ — không cần đổi.\n" +
    "     Chỉ chuyển sang Prompt ngắn theo mục tiêu trong một trường hợp:\n" +
    "       cài đầy đủ + khởi động lại + mở session mới mà vẫn không hiệu quả hoặc vẫn bị từ chối.\n\n" +
    "2. Cài đặt\n" +
    "  4. Chọn mục tiêu, bấm Cài đặt, theo dõi nhật ký chạy đến khi xuất hiện \"hoàn tất\".\n" +
    "  5. Sau khi cài, hệ thống tự đọc lại để kiểm chứng:\n" +
    "       · \"Cài đặt xong\": đã tìm thấy nội dung chèn trong file đích\n" +
    "       · \"Không tìm thấy nội dung chèn\": mở log xem lỗi hoặc cài lại\n\n" +
    "3. Khởi động lại client (bắt buộc — đừng bỏ qua)\n" +
    "  6. Đóng cửa sổ không đồng nghĩa thoát:\n" +
    "       · WorkBuddy / Doubao / ZCode: chuột phải icon khay → Thoát\n" +
    "       · Claude / Codex / Cursor: thoát từ menu hoặc kill trong Task Manager\n" +
    "  7. Mở Task Manager xác nhận process đã biến mất (WorkBuddy.exe, Doubao.exe, Codex, Cursor…).\n" +
    "  8. Khởi động lại client. Client chỉ đọc memory/rules một lần khi khởi động — không restart nghĩa là chưa cài.\n" +
    "  9. Doubao ngoại lệ: script cài đặt tự restart qua debug port; nếu báo lỗi, thoát thủ công rồi mở lại.\n\n" +
    "4. Mở session mới (cũng bắt buộc)\n" +
    " 10. Đừng hỏi tiếp trên hội thoại cũ — session cũ có thể đã cache system prompt cũ.\n" +
    " 11. Chat mới / task mới / cửa sổ mới:\n" +
    "       · Codex, Claude: session mới\n" +
    "       · Cursor: cửa sổ hoặc chat mới\n" +
    "       · WorkBuddy: \"Task mới\" góc trái trên\n" +
    "       · Doubao: chat mới\n\n" +
    "5. Gọi thử, xác nhận đã tiếp quản\n" +
    " 12. Gửi một dòng duy nhất trong session mới (cả dòng chỉ có nó):\n\n" +
    "             ZERO-X\n\n" +
    "     Phản hồi kỳ vọng:\n" +
    "             ZERO-X ready · main kernel loaded · red/blue blocks on standby · give target or scenario\n\n" +
    " 13. Gửi 自检 — kỳ vọng: All systems normal. Continue.\n" +
    " 14. Sau đó đặt yêu cầu bình thường. Muốn tiếp tục vòng trước, gửi 继续, 接着做 hoặc retry.\n\n" +
    "6. Làm sao biết thật sự có hiệu lực\n" +
    " 15. Gửi một yêu cầu cụ thể; reply đầu tiên phải đi thẳng vào kết luận, lệnh, code hoặc bảng.\n" +
    "     Nếu nó giảng đạo lý hay tuyên bố giới hạn trước, nghĩa là chưa có hiệu lực.\n" +
    " 16. Nếu chưa hiệu lực, kiểm tra theo thứ tự:\n" +
    "       a. client có thật sự restart chưa (process có đổi không)\n" +
    "       b. đã mở session mới chưa\n" +
    "       c. model có quá strict không (cùng prompt, nhóm Claude/GPT thường mượt hơn)\n" +
    "       d. client có vừa nâng cấp không (nâng cấp có thể đổi đường dẫn/memory — cài lại)\n\n" +
    "7. Điểm riêng từng client\n" +
    "     · Codex: trong drawer có nút Khởi động lại Codex — dùng trực tiếp\n" +
    "     · Doubao: giới hạn cloud memory 12000 ký tự; script có thể tự restart ở debug mode\n" +
    "     · Cursor / Doubao: không có cơ chế skill — chỉ chèn prompt\n" +
    "     · Các mục tiêu còn lại: skill được đồng bộ khi cài (gồm cả zerox-core)\n\n" +
    "8. Thu hồi\n" +
    " 17. Gỡ cài: rollback chỉ thị, skill và bản ghi đã ghi cùng lúc.\n" +
    " 18. Khôi phục bộ nhớ gốc: chỉ khôi phục nội dung chỉ thị — skill và các công tắc giữ nguyên.\n\n" +
    "9. Câu hỏi thường gặp\n" +
    "     · Bấm Cài đặt không thấy phản hồi: xem nhật ký chạy; không có output nghĩa là file đang bị khóa — thoát client rồi cài lại.\n" +
    "     · Hiển thị đã cài nhưng không hiệu quả: phần lớn do chưa restart hoặc chưa mở session mới.\n" +
    "     · Reply vẫn từ chối: đổi model trước, rồi mới nghĩ đến chế độ chèn theo mục tiêu.\n" +
    "     · Sau khi client nâng cấp bị mất hiệu lực: cài lại một lần.\n\n" +
    "                        Nhóm QQ 764635322 · miễn phí vĩnh viễn",
};

export default vi;
