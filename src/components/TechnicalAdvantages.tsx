import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const TechnicalAdvantages: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in')
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const advantages = [
    {
      icon: '🏗️',
      title: '现代技术架构',
      subtitle: '稳定可靠的系统基础',
      description: '基于 Python、Streamlit 和 Pandas 构建，采用模块化设计和缓存优化，确保系统稳定高效运行。',
      items: [
        { label: '前端', value: 'Streamlit、Plotly、HTML/CSS' },
        { label: '后端', value: 'Python' },
        { label: '数据处理', value: 'Pandas' },
        { label: '数据存储', value: 'CSV (可扩展至数据库)' },
      ],
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: '⚡',
      title: '性能优化',
      subtitle: '快速响应的用户体验',
      description: '通过数据缓存、懒加载和异步处理等技术，确保系统在处理大量数据时仍能保持流畅响应。',
      items: [
        { label: '数据缓存', value: 'Streamlit 数据缓存' },
        { label: '模块加载', value: '按需加载分析模块' },
        { label: '数据处理', value: '高效数据处理算法' },
        { label: '界面设计', value: '响应式界面设计' },
      ],
      color: 'from-orange-500 to-orange-600',
    },
    {
      icon: '🔒',
      title: '数据安全',
      subtitle: '保护敏感信息',
      description: '采用本地数据存储和访问控制，确保学生数据安全，符合教育数据隐私保护要求。',
      items: [
        { label: '存储方式', value: '本地数据存储' },
        { label: '权限控制', value: '访问权限控制' },
        { label: '数据传输', value: '数据加密传输' },
        { label: '隐私标准', value: '符合教育数据隐私标准' },
      ],
      color: 'from-green-500 to-green-600',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  return (
    <section
      id="technical"
      ref={sectionRef}
      className="py-20 md:py-32 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="section-title"
          >
            技术优势
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="section-subtitle"
          >
            先进的技术架构，确保系统稳定、高效、安全
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {advantages.map((advantage, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <div className="card h-full flex flex-col">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${advantage.color} text-white text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {advantage.icon}
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                  {advantage.title}
                </h3>
                <p className="text-lg font-semibold text-primary-500 mb-4">
                  {advantage.subtitle}
                </p>
                <p className="text-neutral-600 mb-6 flex-grow">
                  {advantage.description}
                </p>
                <div className="space-y-3">
                  {advantage.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start space-x-3 bg-neutral-50 rounded-lg p-3 hover:bg-neutral-100 transition-colors duration-200"
                    >
                      <div className="flex-shrink-0 w-24">
                        <span className="text-sm font-semibold text-neutral-700">
                          {item.label}
                        </span>
                      </div>
                      <div className="flex-grow">
                        <span className="text-sm text-neutral-600">
                          {item.value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={itemVariants}
          className="mt-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-8 md:p-12 text-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">99.9%</div>
              <div className="text-primary-100">系统可用性</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">&lt;2s</div>
              <div className="text-primary-100">平均响应时间</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">100%</div>
              <div className="text-primary-100">数据安全保障</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TechnicalAdvantages