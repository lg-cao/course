import React from 'react';

export default function DatabasePrinciple() {
  // 课程数据
  const course = {
    id: 5,
    title: "数据库原理与应用",
    description: "学习数据库的基本原理和SQL语言，掌握数据库设计和管理技能。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=database%20schema%2C%20SQL%20queries%2C%20data%20tables&image_size=landscape_4_3",
    targetAudience: "高职学生，已学过计算机基础课程",
    courseObjectives: [
      "掌握数据库的基本概念和原理",
      "学会使用SQL语言进行数据操作",
      "掌握数据库设计的方法和技巧",
      "了解数据库管理和优化技术",
      "能够设计和实现小型数据库应用系统"
    ],
    courseOutline: [
      {
        week: 1,
        topic: "数据库概述",
        content: [
          "数据库的基本概念",
          "数据库系统的组成",
          "数据模型的分类",
          "数据库管理系统(DBMS)介绍"
        ]
      },
      {
        week: 2,
        topic: "关系模型与关系代数",
        content: [
          "关系模型的基本概念",
          "关系代数运算",
          "关系演算",
          "关系模型的完整性约束"
        ]
      },
      {
        week: 3,
        topic: "SQL语言基础",
        content: [
          "SQL语言的特点与分类",
          "数据定义语言(DDL)",
          "数据操作语言(DML)",
          "基本查询语句"
        ]
      },
      {
        week: 4,
        topic: "SQL高级查询",
        content: [
          "连接查询",
          "子查询",
          "分组与聚合",
          "排序与分页"
        ]
      },
      {
        week: 5,
        topic: "数据库设计基础",
        content: [
          "数据库设计的步骤",
          "需求分析",
          "概念模型设计",
          "E-R图的绘制"
        ]
      },
      {
        week: 6,
        topic: "逻辑结构设计",
        content: [
          "E-R模型向关系模型的转换",
          "关系模式的规范化",
          "范式理论",
          "数据依赖与模式分解"
        ]
      },
      {
        week: 7,
        topic: "物理结构设计",
        content: [
          "物理结构设计的目标",
          "存储结构的选择",
          "索引设计",
          "分区策略"
        ]
      },
      {
        week: 8,
        topic: "数据库管理",
        content: [
          "用户与权限管理",
          "数据备份与恢复",
          "数据库监控",
          "性能优化"
        ]
      },
      {
        week: 9,
        topic: "事务管理",
        content: [
          "事务的概念与特性",
          "并发控制",
          "锁机制",
          "死锁处理"
        ]
      },
      {
        week: 10,
        topic: "数据库安全",
        content: [
          "数据库安全的威胁",
          "安全策略与机制",
          "加密技术",
          "审计与监控"
        ]
      },
      {
        week: 11,
        topic: "NoSQL数据库",
        content: [
          "NoSQL数据库的概念",
          "NoSQL数据库的类型",
          "MongoDB的基本使用",
          "NoSQL与关系数据库的比较"
        ]
      },
      {
        week: 12,
        topic: "数据库应用开发",
        content: [
          "数据库连接技术",
          "ODBC与JDBC",
          "ORM框架",
          "数据库应用案例"
        ]
      },
      {
        week: 13,
        topic: "数据库项目实战",
        content: [
          "项目选题与规划",
          "数据库设计与实现",
          "应用开发与测试",
          "项目文档撰写"
        ]
      },
      {
        week: 14,
        topic: "课程总结与复习",
        content: [
          "课程内容回顾",
          "重点难点梳理",
          "数据库技术的发展趋势",
          "后续学习建议"
        ]
      }
    ],
    assessmentMethods: [
      { type: "平时作业", percentage: 20, description: "包括SQL练习、数据库设计作业等" },
      { type: "实验报告", percentage: 20, description: "实验过程记录和分析结果" },
      { type: "项目作业", percentage: 30, description: "数据库设计与应用开发项目" },
      { type: "期末考试", percentage: 30, description: "理论知识和实践技能考核" }
    ],
    teachingMethods: [
      "理论讲解与案例分析",
      "实验操作与SQL实践",
      "小组讨论与项目协作",
      "线上资源学习与线下辅导"
    ],
    requiredMaterials: [
      "数据库管理系统（如MySQL、SQL Server）",
      "SQL客户端工具",
      "数据库设计工具（如PowerDesigner）",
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