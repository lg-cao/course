import React from 'react';

export default function SupplyChainAnalytics() {
  // 课程数据
  const course = {
    id: 4,
    title: "供应链数据分析",
    description: "应用数据分析技术解决供应链管理中的问题，优化供应链流程。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=supply%20chain%20management%2C%20logistics%20data%2C%20network%20diagram&image_size=landscape_4_3",
    targetAudience: "高职学生，已学过Python基础、数据分析技术等课程",
    courseObjectives: [
      "掌握供应链管理的基本概念和流程",
      "学会使用数据分析技术解决供应链问题",
      "掌握供应链绩效评估和优化方法",
      "了解供应链风险管理和预测技术",
      "能够应用数据分析工具进行供应链决策支持"
    ],
    courseOutline: [
      {
        week: 1,
        topic: "供应链管理概述",
        content: [
          "供应链管理的概念与重要性",
          "供应链的组成与结构",
          "供应链管理的挑战与机遇",
          "供应链数据分析的应用场景"
        ]
      },
      {
        week: 2,
        topic: "供应链数据类型与来源",
        content: [
          "供应链数据的类型与特点",
          "数据来源与数据采集方法",
          "数据质量与数据治理",
          "供应链数据标准化"
        ]
      },
      {
        week: 3,
        topic: "需求预测分析",
        content: [
          "需求预测的重要性",
          "时间序列预测方法",
          "需求预测模型评估",
          "预测结果应用与调整"
        ]
      },
      {
        week: 4,
        topic: "库存优化分析",
        content: [
          "库存管理的基本概念",
          "库存成本分析",
          "库存优化模型",
          "安全库存与再订购点计算"
        ]
      },
      {
        week: 5,
        topic: "供应商分析与选择",
        content: [
          "供应商评估指标体系",
          "供应商绩效分析",
          "供应商选择方法",
          "供应商关系管理"
        ]
      },
      {
        week: 6,
        topic: "物流网络优化",
        content: [
          "物流网络设计原则",
          "运输成本分析",
          "配送路线优化",
          "仓库选址分析"
        ]
      },
      {
        week: 7,
        topic: "供应链绩效评估",
        content: [
          "绩效评估指标体系",
          "关键绩效指标(KPI)设计",
          "绩效数据收集与分析",
          "绩效改进策略"
        ]
      },
      {
        week: 8,
        topic: "供应链风险管理",
        content: [
          "供应链风险识别",
          "风险评估方法",
          "风险缓解策略",
          "供应链弹性分析"
        ]
      },
      {
        week: 9,
        topic: "供应链可视化",
        content: [
          "供应链数据可视化原则",
          "流程图与网络图绘制",
          "绩效仪表盘设计",
          "实时监控系统"
        ]
      },
      {
        week: 10,
        topic: "供应链数字化转型",
        content: [
          "数字化供应链的概念",
          "物联网(IoT)在供应链中的应用",
          "区块链技术与供应链",
          "人工智能在供应链中的应用"
        ]
      },
      {
        week: 11,
        topic: "案例分析与实践",
        content: [
          "制造业供应链案例",
          "零售业供应链案例",
          "医药行业供应链案例",
          "跨境电商供应链案例"
        ]
      },
      {
        week: 12,
        topic: "供应链数据分析项目实战",
        content: [
          "项目选题与规划",
          "数据收集与处理",
          "分析模型构建",
          "项目报告撰写"
        ]
      },
      {
        week: 13,
        topic: "项目展示与互评",
        content: [
          "学生项目展示",
          "同学互评",
          "教师点评",
          "项目改进建议"
        ]
      },
      {
        week: 14,
        topic: "课程总结与复习",
        content: [
          "课程内容回顾",
          "重点难点梳理",
          "供应链数据分析的发展趋势",
          "后续学习建议"
        ]
      }
    ],
    assessmentMethods: [
      { type: "平时作业", percentage: 20, description: "包括案例分析、数据分析练习等" },
      { type: "实验报告", percentage: 20, description: "实验过程记录和分析结果" },
      { type: "项目作业", percentage: 30, description: "供应链数据分析项目设计与实现" },
      { type: "期末考试", percentage: 30, description: "理论知识和实践技能考核" }
    ],
    teachingMethods: [
      "理论讲解与案例分析",
      "实验操作与软件实践",
      "小组讨论与项目协作",
      "企业参观与专家讲座"
    ],
    requiredMaterials: [
      "Python编程环境",
      "Excel或Google Sheets",
      "供应链管理软件（如ERP系统演示）",
      "课程讲义与案例集"
    ]
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 导航栏 */}
      <nav className="bg-blue-900 text-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="text-xl font-bold">操龙国 - 个人页面</div>
          <div className="hidden md:flex space-x-6">
            <a href="/" className="hover:text-blue-200 transition-colors">首页</a>
            <a href="/#courses" className="hover:text-blue-200 transition-colors">课程</a>
            <a href="/#about" className="hover:text-blue-200 transition-colors">关于我</a>
          </div>
          <div className="md:hidden">
            <button className="focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* 课程详情 */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* 课程标题与简介 */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold mb-4 text-blue-900">{course.title}</h1>
            <p className="text-lg text-gray-600 mb-6">{course.description}</p>
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-xl font-bold mb-4 text-blue-800">课程受众</h2>
              <p className="text-gray-700">{course.targetAudience}</p>
            </div>
          </div>

          {/* 课程目标 */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-blue-800">课程目标</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              {course.courseObjectives.map((objective, index) => (
                <li key={index}>{objective}</li>
              ))}
            </ul>
          </div>

          {/* 课程大纲 */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-bold mb-6 text-blue-800">课程大纲</h2>
            <div className="space-y-6">
              {course.courseOutline.map((week) => (
                <div key={week.week} className="border-l-4 border-blue-500 pl-4">
                  <h3 className="text-xl font-semibold mb-2 text-blue-700">第{week.week}周：{week.topic}</h3>
                  <ul className="list-disc list-inside space-y-1 text-gray-700">
                    {week.content.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 评估方式 */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-blue-800">评估方式</h2>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">评估类型</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">权重</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">说明</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {course.assessmentMethods.map((method, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{method.type}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{method.percentage}%</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{method.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 教学方法 */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-blue-800">教学方法</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              {course.teachingMethods.map((method, index) => (
                <li key={index}>{method}</li>
              ))}
            </ul>
          </div>

          {/* 所需材料 */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-bold mb-4 text-blue-800">所需材料</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              {course.requiredMaterials.map((material, index) => (
                <li key={index}>{material}</li>
              ))}
            </ul>
          </div>

          {/* 返回按钮 */}
          <div className="mt-12">
            <a 
              href="/" 
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition-colors"
            >
              返回首页
            </a>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-blue-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="mb-4">广东科学技术职业学院 | 商学院 | 商务数据分析与应用专业</p>
          <p>&copy; {new Date().getFullYear()} 操龙国个人页面</p>
        </div>
      </footer>
    </div>
  );
}