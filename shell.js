/*
 * shell.js — phần CHẠY của trang shortcut "Quản Lí Kho". index.html chỉ là khung cố định, mỗi lần mở app đều tải file
 * này MỚI NHẤT (kèm ?v=thời gian → không dùng bản cũ trong bộ nhớ điện thoại). Sửa trang shortcut = sửa file này rồi
 * đẩy lên GitHub → mọi shortcut đã tạo tự nhận, KHÔNG phải xoá / tạo lại shortcut.
 * (index.html có sẵn 1 bản dự phòng giống hệt phần dưới, dùng khi mạng lỗi không tải được file này.)
 */
(function () {
  if (window.KHO_STARTED) return;
  window.KHO_STARTED = 'shell';

  // Link web app Google Apps Script (Triển khai → Quản lý → Phiên bản mới thì link GIỮ NGUYÊN)
  var APP = 'https://script.google.com/macros/s/AKfycbwdKOHlY0BK84ctdKqXd1L3fHbSaVyyrDAtJsC_lLUhSANZOmpPKf0h5d42LMeG5DLw/exec';

  // Giữ hộ app những gì app lưu (ghi nhớ đăng nhập, dữ liệu mở nhanh). Mở từ shortcut, điện thoại có thể xoá bộ nhớ
  // của app (nằm trong khung) khi tắt; bộ nhớ của trang này thì không → mở lại vẫn còn đăng nhập.
  // Chỉ nhận / trả cho đúng app Kho (địa chỉ *-script.googleusercontent.com của Google Apps Script), chỉ các mục kho_*.
  var APP_ORIGIN = /^https:\/\/[a-z0-9-]+-script\.googleusercontent\.com$/;
  window.addEventListener('message', function (e) {
    var d = e.data;
    if (!APP_ORIGIN.test(e.origin) || !d || typeof d !== 'object') return;
    try {
      if (d.kho === 'get') {
        var all = {};
        for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (/^kho_/.test(k)) all[k] = localStorage.getItem(k); }
        e.source.postMessage({ kho: 'all', data: all }, e.origin);
      } else if (d.kho === 'set' && /^kho_[a-z_]{1,30}$/.test(d.k)) {
        if (d.v === null) localStorage.removeItem(d.k);
        else if (typeof d.v === 'string') localStorage.setItem(d.k, d.v);
      }
    } catch (x) {}
  });

  var f = document.getElementById('app');
  document.getElementById('direct').href = APP;
  f.onload = function () { document.getElementById('wait').style.display = 'none'; };
  setTimeout(function () { document.getElementById('slow').hidden = false; }, 12000);
  f.src = APP;
})();
