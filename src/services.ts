// 这里只读取可公开的前端配置。预览构建也可能是生产模式，统计还需要匹配正式域名。
export const services = {
  waline: import.meta.env.VITE_WALINE_URL?.trim() || '',
  umamiScript: import.meta.env.VITE_UMAMI_SCRIPT?.trim() || '',
  umamiId: import.meta.env.VITE_UMAMI_ID?.trim() || '',
  umamiHosts: (import.meta.env.VITE_UMAMI_HOSTS?.trim() || 'shanshui.site,www.shanshui.site')
    .toLowerCase().split(/\s*,\s*/)
}
