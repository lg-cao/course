import React from 'react';
import { useParams } from 'react-router-dom';

export default function CourseDetail() {
  const { courseId } = useParams<{ courseId: string }>();

  // 课程数据 - 后续可以从数据文件或API获取
  const course = {
    id: 2,
    title: "数据分析技术",
    description: "学习数据分析的基本方法和工具，包括数据清洗、可视化和统计分析。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=data%20analysis%20dashboard%2C%20charts%20and%20graphs%2C%20modern%20interface&image_size=landscape_4_3",
    targetAudience: "高职大二第二学期学生，已学过Python基础、数据采集与处理、商务数据分析与应用基础等课程",
    courseObjectives: [
      "掌握数据分析的基本概念和方法",
      "熟练使用Python进行数据清洗和预处理",
      "学会使用数据可视化工具呈现分析结果",
      "掌握基本的统计分析方法和应用",
      "能够独立完成数据分析项目并撰写分析报告"
    ],
    courseOutline: [
      {
        week: 1,
        topic: "课程介绍与数据分析概述",
        content: [
          "课程目标与要求",
          "数据分析的定义与流程",
          "数据分析在商务中的应用",
          "常用数据分析工具介绍"
        ]
      },
      {
        week: 2,
        topic: "数据清洗与预处理",
        content: [
          "数据质量评估",
          "缺失值处理方法",
          "异常值检测与处理",
          "数据标准化与归一化"
        ]
      },
      {
        week: 3,
        topic: "数据可视化基础",
        content: [
          "数据可视化原则",
          "Matplotlib库的使用",
          "Seaborn库的使用",
          "常见图表类型及应用场景"
        ]
      },
      {
        week: 4,
        topic: "高级数据可视化",
        content: [
          "交互式可视化工具",
          "Plotly库的使用",
          "数据仪表盘设计",
          "可视化最佳实践"
        ]
      },
      {
        week: 5,
        topic: "描述性统计分析",
        content: [
          "数据分布特征",
          "集中趋势度量",
          "离散程度度量",
          "相关性分析"
        ]
      },
      {
        week: 6,
        topic: "推断性统计分析",
        content: [
          "假设检验基础",
          "t检验与方差分析",
          "卡方检验",
          "统计显著性判断"
        ]
      },
      {
        week: 7,
        topic: "回归分析",
        content: [
          "线性回归模型",
          "多元回归分析",
          "模型评估与选择",
          "回归分析案例实践"
        ]
      },
      {
        week: 8,
        topic: "聚类分析",
        content: [
          "聚类分析原理",
          "K-means算法",
          "层次聚类",
          "聚类结果评估"
        ]
      },
      {
        week: 9,
        topic: "分类算法",
        content: [
          "分类问题概述",
          "决策树算法",
          "随机森林",
          "模型评估指标"
        ]
      },
      {
        week: 10,
        topic: "时间序列分析",
        content: [
          "时间序列数据特征",
          "移动平均法",
          "指数平滑法",
          "时间序列预测"
        ]
      },
      {
        week: 11,
        topic: "文本数据分析",
        content: [
          "文本数据处理基础",
          "词频分析",
          "情感分析",
          "文本可视化"
        ]
      },
      {
        week: 12,
        topic: "数据分析项目实战",
        content: [
          "项目选题与规划",
          "数据获取与清洗",
          "数据分析与可视化",
          "分析报告撰写"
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
          "数据分析职业发展",
          "后续学习建议"
        ]
      }
    ],
    assessmentMethods: [
      { type: "平时作业", percentage: 20, description: "包括数据清洗、可视化练习等" },
      { type: "实验报告", percentage: 20, description: "实验过程记录和分析结果" },
      { type: "项目作业", percentage: 30, description: "数据分析项目设计与实现" },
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
      "pandas、numpy、matplotlib、seaborn等库",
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