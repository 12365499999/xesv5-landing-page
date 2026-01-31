import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const UseCases: React.FC = () => {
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

  const useCases = [
    {
      icon: '👨‍🏫',
      title: '教师应用场景',
      description: '帮助教师了解学生学习情况，识别学习困难点，制定个性化教学策略，提升教学效果。',
      applications: [
        {
          title: '跟踪学生作业完成情况',
          description: '实时监控每位学生的作业提交状态，及时发现未完成作业的学生，进行针对性提醒和辅导。',
        },
        {
          title: '分析学生错题类型和原因',
          description: '通过数据分析识别学生常犯的错误类型，找出知识薄弱点，为后续教学提供精准指导。',
        },
        {
          title: '评估教学效果和调整教学计划',
          description: '基于学生表现数据评估教学效果，及时调整教学策略和计划，提高教学质量。',
        },
        {
          title: '与家长沟通学生学习状态',
          description: '提供详细的学生学习数据报告，与家长进行有效沟通，共同促进学生进步。',
        },
      ],
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: '🏫',
      title: '学校管理者应用场景',
      description: '为学校管理者提供班级整体表现数据，帮助评估教学质量，制定学校教育发展策略。',
      applications: [
        {
          title: '监控各班级教学进度和质量',
          description: '实时查看各班级的教学进度和学生表现，确保教学质量符合学校标准。',
        },
        {
          title: '评估教师教学效果',
          description: '通过数据分析评估教师的教学效果，为教师考核和培训提供客观依据。',
        },
        {
          title: '识别学校整体教学优势和不足',
          description: '全面分析学校教学数据，发现教学优势和不足，制定改进措施。',
        },
        {
          title: '支持学校教育决策',
          description: '基于数据为学校教育决策提供支持，提高决策的科学性和准确性。',
        },
      ],
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: '🏢',
      title: '教育机构应用场景',
      description: '为教育机构提供多校区、多班级的统一数据视图，帮助总部监控和管理各分校教学情况。',
      applications: [
        {
          title: '多校区教学数据对比分析',
          description: '对比分析不同校区的教学数据，发现优秀实践和需要改进的方面。',
        },
        {
          title: '标准化教学质量评估',
          description: '建立统一的教学质量评估标准，确保各分校教学质量一致。',
        },
        {
          title: '识别优秀教学方法和案例',
          description: '通过数据分析发现优秀的教学方法和成功案例，在全机构推广。',
        },
        {
          title: '支持教育产品和服务改进',
          description: '基于教学数据反馈，改进教育产品和服务，提升客户满意度。',
        },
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
      id="usecases"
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
            使用场景
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="section-subtitle"
          >
            满足不同角色的教育数据分析需求
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariants}
          className="space-y-12"
        >
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="card overflow-hidden"
            >
              <div className={`p-6 md:p-8 ${useCase.bgColor} rounded-t-xl`}>
                <div className="flex items-center space-x-4 mb-4">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${useCase.color} text-white text-3xl`}>
                    {useCase.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-neutral-900">
                      {useCase.title}
                    </h3>
                  </div>
                </div>
                <p className="text-neutral-700 text-lg">
                  {useCase.description}
                </p>
              </div>
              <div className="p-6 md:p-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {useCase.applications.map((app, idx) => (
                    <div
                      key={idx}
                      className="bg-neutral-50 rounded-lg p-5 hover:bg-neutral-100 transition-colors duration-200"
                    >
                      <h4 className="font-semibold text-neutral-900 mb-2 flex items-start">
                        <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-primary-500 text-white text-xs mr-2 flex-shrink-0 mt-1">
                          {idx + 1}
                        </span>
                        {app.title}
                      </h4>
                      <p className="text-sm text-neutral-600 leading-relaxed">
                        {app.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default UseCases