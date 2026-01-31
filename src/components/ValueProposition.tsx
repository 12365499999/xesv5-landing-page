import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const ValueProposition: React.FC = () => {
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

  const values = [
    {
      icon: '🎯',
      title: '精准教学',
      description: '基于学生表现数据，精准识别学习困难点，制定个性化教学策略，提高教学针对性和有效性。',
      benefits: [
        '精准定位学生知识薄弱点',
        '个性化学习路径规划',
        '针对性教学资源推荐',
        '实时学习效果反馈',
      ],
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: '⚡',
      title: '效率提升',
      description: '自动化数据收集和分析，减少教师手动统计工作，将更多时间投入到教学本身。',
      benefits: [
        '自动化数据采集',
        '智能数据分析报告',
        '减少重复性工作',
        '提高工作效率',
      ],
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      icon: '📊',
      title: '数据驱动',
      description: '基于客观数据进行教育决策，避免主观判断偏差，提高决策科学性和准确性。',
      benefits: [
        '客观数据分析',
        '科学决策支持',
        '减少主观偏差',
        '提高决策准确性',
      ],
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: '📈',
      title: '持续改进',
      description: '通过趋势分析和对比评估，持续监控教学效果，推动教育质量不断提升。',
      benefits: [
        '实时教学质量监控',
        '趋势分析预测',
        '对比评估优化',
        '持续质量提升',
      ],
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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
      id="value"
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
            核心价值
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="section-subtitle"
          >
            助力教育质量提升
          </motion.p>
          <motion.p
            variants={itemVariants}
            className="text-lg text-neutral-600 max-w-3xl mx-auto"
          >
            通过数据驱动的决策支持，为教育注入新活力
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16"
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <div className="card h-full flex flex-col">
                <div className={`p-6 ${value.bgColor} rounded-t-xl`}>
                  <div className="flex items-center space-x-4 mb-4">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${value.color} text-white text-3xl group-hover:scale-110 transition-transform duration-300`}>
                      {value.icon}
                    </div>
                    <h3 className="text-2xl font-bold text-neutral-900">
                      {value.title}
                    </h3>
                  </div>
                  <p className="text-neutral-700">
                    {value.description}
                  </p>
                </div>
                <div className="p-6 flex-grow">
                  <h4 className="font-semibold text-neutral-900 mb-4">
                    核心优势：
                  </h4>
                  <ul className="space-y-3">
                    {value.benefits.map((benefit, idx) => (
                      <li
                        key={idx}
                        className="flex items-start space-x-3 text-neutral-700"
                      >
                        <svg
                          className="w-5 h-5 text-secondary-green flex-shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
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
          className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-8 md:p-12 text-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                为什么选择 XESV5？
              </h3>
              <p className="text-primary-100 text-lg leading-relaxed mb-6">
                XESV5 学生表现仪表板不仅仅是一个数据分析工具，更是一个完整的教育质量提升解决方案。我们致力于通过先进的技术和深入的教育理解，为教育机构提供最优质的数据分析服务。
              </p>
              <ul className="space-y-3">
                <li className="flex items-start space-x-3">
                  <svg
                    className="w-6 h-6 flex-shrink-0 mt-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>专业的教育数据分析团队</span>
                </li>
                <li className="flex items-start space-x-3">
                  <svg
                    className="w-6 h-6 flex-shrink-0 mt-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>先进的技术架构和算法</span>
                </li>
                <li className="flex items-start space-x-3">
                  <svg
                    className="w-6 h-6 flex-shrink-0 mt-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>完善的数据安全保障</span>
                </li>
                <li className="flex items-start space-x-3">
                  <svg
                    className="w-6 h-6 flex-shrink-0 mt-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>7x24小时技术支持</span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-4xl md:text-5xl font-bold mb-2">500+</div>
                  <div className="text-primary-100">合作学校</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-4xl md:text-5xl font-bold mb-2">100万+</div>
                  <div className="text-primary-100">服务学生</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-4xl md:text-5xl font-bold mb-2">98%</div>
                  <div className="text-primary-100">客户满意度</div>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="text-4xl md:text-5xl font-bold mb-2">5年+</div>
                  <div className="text-primary-100">行业经验</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ValueProposition