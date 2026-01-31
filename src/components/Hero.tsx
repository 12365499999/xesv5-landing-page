import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import Plot from 'react-plotly.js'

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in')
        }
      },
      { threshold: 0.1 }
    )

    if (containerRef.current) {
      observer.observe(containerRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const sampleData = {
    x: ['课程1', '课程2', '课程3', '课程4', '课程5'],
    y: [85, 92, 78, 88, 95],
    type: 'bar' as const,
    marker: {
      color: ['#1E88E5', '#42A5F5', '#64B5F6', '#90CAF9', '#BBDEFB'],
    },
  }

  const sampleLineData = {
    x: ['第1周', '第2周', '第3周', '第4周', '第5周', '第6周', '第7周', '第8周'],
    y: [65, 72, 78, 85, 82, 90, 88, 95],
    type: 'scatter' as const,
    mode: 'lines+markers' as const,
    line: {
      color: '#4CAF50',
      width: 3,
    },
    marker: {
      color: '#4CAF50',
      size: 8,
    },
  }

  const advantages = [
    {
      icon: '🔍',
      title: '多维度数据分析',
      description: '从多个角度全面分析学生学习表现',
    },
    {
      icon: '📈',
      title: '实时可视化报表',
      description: '直观呈现数据，一目了然',
    },
    {
      icon: '🎯',
      title: '精准学生画像',
      description: '深度了解每个学生的学习特点',
    },
    {
      icon: '📊',
      title: '智能趋势预测',
      description: '基于数据预测学习发展趋势',
    },
    {
      icon: '🔧',
      title: '灵活系统配置',
      description: '根据需求自定义分析维度',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section
      id="hero"
      ref={containerRef}
      className="min-h-screen bg-gradient-to-br from-primary-500 via-primary-600 to-primary-800 flex items-center pt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="text-white">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              XESV5 学生表现仪表板
            </h1>
            <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold mb-6 text-primary-100">
              赋能教育决策的智能分析平台
            </h2>
            <p className="text-lg md:text-xl text-primary-100 mb-8 leading-relaxed">
              通过多维度数据分析，为教师和教育管理者提供全面、深入的学生表现洞察，助力教育质量提升
            </p>
            <p className="text-base md:text-lg text-primary-200 mb-10 leading-relaxed">
              XESV5 学生表现仪表板是一款专为教育机构打造的智能分析系统，通过整合和分析学生学习数据，提供多维度、可视化的表现评估，帮助教师精准识别学生学习状态，制定个性化教学策略，提升教学效果。
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="btn-primary bg-white text-primary-600 hover:bg-primary-50">
                开始探索
              </button>
              <button className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600">
                预约演示
              </button>
            </div>

            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
              variants={containerVariants}
            >
              {advantages.map((advantage, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-start space-x-3 bg-white/10 backdrop-blur-sm rounded-lg p-4 hover:bg-white/20 transition-all duration-300"
                >
                  <span className="text-3xl">{advantage.icon}</span>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">
                      {advantage.title}
                    </h3>
                    <p className="text-sm text-primary-200">
                      {advantage.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="relative"
          >
            <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  班级表现概览
                </h3>
                <p className="text-sm text-neutral-600">
                  实时监控各班级学习表现
                </p>
              </div>
              <Plot
                data={[sampleData]}
                layout={{
                  margin: { t: 20, r: 20, b: 40, l: 50 },
                  paper_bgcolor: 'rgba(0,0,0,0)',
                  plot_bgcolor: 'rgba(0,0,0,0)',
                  font: { family: 'Inter, sans-serif' },
                  xaxis: {
                    title: '课程',
                    gridcolor: 'rgba(0,0,0,0.1)',
                  },
                  yaxis: {
                    title: '平均分',
                    gridcolor: 'rgba(0,0,0,0.1)',
                    range: [0, 100],
                  },
                  showlegend: false,
                  responsive: true,
                }}
                config={{
                  displayModeBar: false,
                  responsive: true,
                }}
                style={{ width: '100%', height: '300px' }}
                useResizeHandler={true}
              />
            </div>

            <div className="mt-6 bg-white rounded-2xl shadow-2xl p-6 md:p-8">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-neutral-900 mb-2">
                  学习趋势分析
                </h3>
                <p className="text-sm text-neutral-600">
                  追踪学生学习进步轨迹
                </p>
              </div>
              <Plot
                data={[sampleLineData]}
                layout={{
                  margin: { t: 20, r: 20, b: 40, l: 50 },
                  paper_bgcolor: 'rgba(0,0,0,0)',
                  plot_bgcolor: 'rgba(0,0,0,0)',
                  font: { family: 'Inter, sans-serif' },
                  xaxis: {
                    title: '时间',
                    gridcolor: 'rgba(0,0,0,0.1)',
                  },
                  yaxis: {
                    title: '分数',
                    gridcolor: 'rgba(0,0,0,0.1)',
                    range: [0, 100],
                  },
                  showlegend: false,
                  responsive: true,
                }}
                config={{
                  displayModeBar: false,
                  responsive: true,
                }}
                style={{ width: '100%', height: '300px' }}
                useResizeHandler={true}
              />
            </div>

            <div className="absolute -top-4 -right-4 w-20 h-20 bg-secondary-orange rounded-full opacity-20 blur-xl animate-pulse" />
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-secondary-green rounded-full opacity-20 blur-xl animate-pulse" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero