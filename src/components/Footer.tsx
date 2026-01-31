import React from 'react'

const Footer: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const quickLinks = [
    { id: 'hero', label: '首页' },
    { id: 'features', label: '功能介绍' },
    { id: 'technical', label: '技术特点' },
    { id: 'usecases', label: '使用场景' },
    { id: 'value', label: '价值主张' },
    { id: 'contact', label: '联系我们' },
  ]

  const socialLinks = [
    {
      name: '微信',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.225 4.045-1.467 6.055-.632.036-.012.072-.024.109-.034C16.238 3.632 12.824 2.188 8.691 2.188zm-2.093 3.271c.651 0 1.18.53 1.18 1.181a1.18 1.18 0 0 1-1.18 1.182 1.18 1.18 0 0 1-1.181-1.182c0-.651.529-1.181 1.181-1.181zm4.184 0c.651 0 1.18.53 1.18 1.181a1.18 1.18 0 0 1-1.18 1.182 1.18 1.18 0 0 1-1.181-1.182c0-.651.529-1.181 1.181-1.181zm6.9 2.853c-1.786-.009-3.775.536-5.28 1.653-1.748 1.292-2.27 3.538-1.448 5.83.766 2.143 2.915 3.864 5.338 3.864.842 0 1.646-.12 2.408-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.046c.134 0 .242-.108.242-.242 0-.06-.023-.12-.038-.177l-.325-1.233a.492.492 0 0 1 .177-.554C22.163 16.606 23 14.836 23 12.85c0-3.327-2.917-6.038-6.518-6.038zm-2.295 2.724c.545 0 .987.442.987.987a.987.987 0 0 1-.987.987.987.987 0 0 1-.987-.987c0-.545.442-.987.987-.987zm3.496 0c.545 0 .987.442.987.987a.987.987 0 0 1-.987.987.987.987 0 0 1-.987-.987c0-.545.442-.987.987-.987z" />
        </svg>
      ),
    },
    {
      name: '微博',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9.45 2.1c-5.15.35-9.05 4.52-8.7 9.65.35 5.13 4.55 9.05 9.7 8.7 5.15-.35 9.05-4.52 8.7-9.65-.35-5.13-4.55-9.05-9.7-8.7zm5.55 5.7c.7 0 1.25.55 1.25 1.25s-.55 1.25-1.25 1.25-1.25-.55-1.25-1.25.55-1.25 1.25-1.25zm-5.5 0c.7 0 1.25.55 1.25 1.25s-.55 1.25-1.25 1.25-1.25-.55-1.25-1.25.55-1.25 1.25-1.25zm2.75 6.5c-2.2 0-4-1.35-4-3s1.8-3 4-3 4 1.35 4 3-1.8 3-4 3z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
      ),
    },
    {
      name: 'GitHub',
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
        </svg>
      ),
    },
  ]

  return (
    <footer
      id="contact"
      className="bg-neutral-900 text-white py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <span className="text-3xl">📊</span>
              <span className="text-xl font-bold">
                XESV5 学生表现仪表板
              </span>
            </div>
            <p className="text-neutral-400 mb-6 leading-relaxed">
              赋能教育决策的智能分析平台，通过多维度数据分析，为教师和教育管理者提供全面、深入的学生表现洞察，助力教育质量提升。
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">
              联系信息
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <svg
                  className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
                <div>
                  <p className="font-semibold text-white">公司名称</p>
                  <p className="text-neutral-400">XESV5 教育科技</p>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <svg
                  className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <div>
                  <p className="font-semibold text-white">邮箱</p>
                  <a
                    href="mailto:1458208459@qq.com"
                    className="text-neutral-400 hover:text-primary-400 transition-colors duration-200"
                  >
                    1458208459@qq.com
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <svg
                  className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <div>
                  <p className="font-semibold text-white">电话</p>
                  <a
                    href="tel:17891041748"
                    className="text-neutral-400 hover:text-primary-400 transition-colors duration-200"
                  >
                    17891041748
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <svg
                  className="w-5 h-5 text-primary-400 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <div>
                  <p className="font-semibold text-white">地址</p>
                  <p className="text-neutral-400">
                    西安市五路口民生百货五楼尚书会议室
                  </p>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">
              快速链接
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-neutral-400 hover:text-primary-400 transition-colors duration-200"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-6">
              关注我们
            </h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-neutral-800 text-neutral-400 hover:bg-primary-500 hover:text-white transition-all duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-neutral-400 text-sm mb-2">
                订阅我们的新闻通讯
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="输入您的邮箱"
                  className="flex-grow px-4 py-2 rounded-l-lg bg-neutral-800 border border-neutral-700 text-white placeholder-neutral-500 focus:outline-none focus:border-primary-500"
                />
                <button className="btn-primary rounded-l-none">
                  订阅
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-neutral-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-neutral-400 text-sm">
              © 2026 LCK&ML etc. 保留所有权利.
            </p>
            <div className="flex space-x-6 text-sm">
              <a
                href="#"
                className="text-neutral-400 hover:text-primary-400 transition-colors duration-200"
              >
                隐私政策
              </a>
              <a
                href="#"
                className="text-neutral-400 hover:text-primary-400 transition-colors duration-200"
              >
                服务条款
              </a>
              <a
                href="#"
                className="text-neutral-400 hover:text-primary-400 transition-colors duration-200"
              >
                Cookie 政策
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer