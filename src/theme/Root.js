import React, {useEffect} from 'react';

const TARGET_URL = 'https://bettbox.appshub.cc/';

/**
 * 全站跳转：本站为个人整理维护的非官方中文文档，
 * 访问时统一引导至 Bettbox 官方站。
 *
 * 如需临时查看本站，可访问 /?noredirect=1，
 * 当前浏览器会话内将不再跳转。
 */
export default function Root({children}) {
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('noredirect') === '1') {
        window.sessionStorage.setItem('bettbox-docs-noredirect', '1');
      }
      if (window.sessionStorage.getItem('bettbox-docs-noredirect') === '1') {
        return;
      }
    } catch (e) {
      // 隐私模式下 sessionStorage 可能不可用，忽略并继续跳转
    }
    window.location.replace(TARGET_URL);
  }, []);

  return <>{children}</>;
}
