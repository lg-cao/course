import React from 'react';

export default function DataCollection() {
  // 课程数据
  const course = {
    id: 3,
    title: "数据采集与处理",
    description: "掌握数据采集的方法和工具，学习如何处理和预处理各种类型的数据。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=data%20collection%20process%2C%20web%20scraping%2C%20data%20pipelines&image_size=landscape_4_3",
    targetAudience: "高职学生，已学过Python基础课程",
    courseObjectives: [
      "掌握数据采集的基本概念和方法",
      "学会使用Python进行网络数据抓取",
      "掌握数据预处理和清洗的技术",
      "了解数据格式转换和数据集成",
      "能够设计和实现完整的数据采集与处理流程"
    ],
    courseOutline: [
      {
        week: 1,
        topic: "数据采集概述",
        content: [
          "数据采集的概念与重要性",
          "数据采集的类型与方法",
          "数据采集的伦理与法律问题",
          "数据采集工具介绍"
        ]
      },
      {
        week: 2,
        topic: "网络数据采集基础",
        content: [
          "HTTP协议基础",
          "Requests库的使用",
          "HTML基础与解析",
          "BeautifulSoup库的使用"
        ]
      },
      {
        week: 3,
        topic: "高级网络数据采集",
        content: [
          "动态网页数据采集",
          "Selenium库的使用",
          "API接口数据获取",
          "爬虫的反爬策略"
        ]
      },
      {
        week: 4,
        topic: "数据存储",
        content: [
          "数据存储格式介绍",
          "CSV、JSON、XML等格式处理",
          "数据库存储基础",
          "SQLite的使用"
        ]
      },
      {
        week: 5,
        topic: "数据预处理",
        content: [
          "数据质量评估",
          "缺失值处理方法",
          "异常值检测与处理",
          "数据去重与清洗"
        ]
      },
      {
        week: 6,
        topic: "数据转换",
        content: [
          "数据类型转换",
          "数据标准化与归一化",
          "特征工程基础",
          "数据格式转换工具"
        ]
      },
      {
        week: 7,
        topic: "文本数据处理",
        content: [
          "文本数据的特点",
          "文本分词与预处理",
          "TF-IDF与词袋模型",
          "文本数据可视化"
        ]
      },
      {
        week: 8,
        topic: "时间序列数据处理",
        content: [
          "时间序列数据的特点",
          "时间序列数据清洗",
          "时间序列数据转换",
          "时间序列数据可视化"
        ]
      },
      {
        week: 9,
        topic: "图像数据处理",
        content: [
          "图像数据的特点",
          "图像数据读取与存储",
          "图像预处理技术",
          "图像特征提取"
        ]
      },
      {
        week: 10,
        topic: "数据集成",
        content: [
          "数据集成的概念",
          "多源数据整合",
          "数据融合技术",
          "数据集成工具"
        ]
      },
      {
        week: 11,
        topic: "数据采集与处理自动化",
        content: [
          "自动化脚本编写",
          "定时任务设置",
          "数据采集监控",
          "错误处理与日志"
        ]
      },
      {
        week: 12,
        topic: "数据采集项目实战",
        content: [
          "项目选题与规划",
          "数据采集方案设计",
          "数据处理流程实现",
          "项目文档撰写"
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
          "数据采集与处理的发展趋势",
          "后续学习建议"
        ]
      }
    ],
    assessmentMethods: [
      { type: "平时作业", percentage: 20, description: "包括数据采集练习、数据处理任务等" },
      { type: "实验报告", percentage: 20, description: "实验过程记录和数据分析" },
      { type: "项目作业", percentage: 30, description: "数据采集与处理项目设计与实现" },
      { type: "期末考试", percentage: 30, description: "理论知识和实践技能考核" }
    ],
    teachingMethods: [
      "理论讲解与案例分析",
      "实验操作与代码实践",
      "小组讨论与项目协作",
      "线上资源学习与线下辅导"
    ],
    requiredMaterials: [
      "Python编程环境",
      "Jupyter Notebook",
      "Requests、BeautifulSoup、Selenium等库",
      "课程讲义与实验指导书"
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