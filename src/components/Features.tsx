import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const Features: React.FC = () => {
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

  const features = [
    {
      icon: '📋',
      title: '多维度视图',
      subtitle: '全方位了解学生表现',
      description: '提供班级视图、讲次视图、题目视图、学生视图等多种视角，从不同维度分析学生学习情况，帮助教师全面了解班级整体表现和个体差异。',
      features: [
        '班级表现概览与对比',
        '讲次表现趋势分析',
        '题目难度与错误率分析',
        '学生个人学习轨迹追踪',
      ],
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: '📊',
      title: '高级分析指标',
      subtitle: '深入洞察学习行为',
      description: '通过提交率、准确率、一致性指数、表现稳定性、参与度强度、进步潜力等多种高级指标，深入分析学生学习行为和表现特征。',
      features: [
        '提交率与准确率',
        '一致性指数',
        '表现稳定性',
        '参与度强度',
        '进步潜力',
        '同伴比较基准 (Z-Score)',
      ],
      color: 'from-green-500 to-green-600',
    },
    {
      icon: '🎨',
      title: '数据可视化',
      subtitle: '直观呈现分析结果',
      description: '运用先进的 Plotly 图表库，创建丰富多样的数据可视化效果，包括柱状图、折线图、热力图等，使复杂数据直观易懂。',
      features: [
        '班级表现对比图',
        '讲次表现趋势图',
        '题目难度分布图',
        '学生表现雷达图',
        '学习进度热力图',
      ],
      color: 'from-purple-500 to-purple-600',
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
      id="features"
      ref={sectionRef}
      className="py-20 md:py-32 bg-neutral-50"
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
            功能亮点
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="section-subtitle"
          >
            强大的功能设计，满足教育数据分析的全方位需求
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <div className="card h-full flex flex-col">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} text-white text-3xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-lg font-semibold text-primary-500 mb-4">
                  {feature.subtitle}
                </p>
                <p className="text-neutral-600 mb-6 flex-grow">
                  {feature.description}
                </p>
                <ul className="space-y-3">
                  {feature.features.map((item, idx) => (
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
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Features