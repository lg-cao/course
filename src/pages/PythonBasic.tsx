import React from 'react';

export default function PythonBasic() {
  // 课程数据
  const course = {
    id: 1,
    title: "Python基础",
    description: "介绍Python编程语言的基本概念、语法和应用，为数据分析打下基础。",
    image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Python%20programming%20code%20on%20screen%2C%20educational%20setting%2C%20clean%20modern%20design&image_size=landscape_4_3",
    targetAudience: "高职学生，无编程基础或基础薄弱的学生",
    courseObjectives: [
      "掌握Python的基本语法和编程概念",
      "学会使用Python进行简单的数据处理",
      "了解Python的常用库和工具",
      "培养编程思维和解决问题的能力",
      "为后续的数据分析课程打下基础"
    ],
    courseOutline: [
      {
        week: 1,
        topic: "Python简介与环境搭建",
        content: [
          "Python的历史与特点",
          "Python的安装与配置",
          "开发环境的选择与设置",
          "第一个Python程序"
        ]
      },
      {
        week: 2,
        topic: "Python基础语法",
        content: [
          "变量与数据类型",
          "运算符与表达式",
          "输入与输出",
          "注释与代码风格"
        ]
      },
      {
        week: 3,
        topic: "控制流语句",
        content: [
          "条件语句（if-elif-else）",
          "循环语句（for、while）",
          "循环控制（break、continue）",
          "综合练习"
        ]
      },
      {
        week: 4,
        topic: "数据结构",
        content: [
          "列表（List）",
          "元组（Tuple）",
          "字典（Dictionary）",
          "集合（Set）"
        ]
      },
      {
        week: 5,
        topic: "函数",
        content: [
          "函数的定义与调用",
          "参数与返回值",
          "局部变量与全局变量",
          " lambda函数"
        ]
      },
      {
        week: 6,
        topic: "模块与包",
        content: [
          "模块的导入与使用",
          "标准库的介绍",
          "包的概念与结构",
          "第三方库的安装与使用"
        ]
      },
      {
        week: 7,
        topic: "文件操作",
        content: [
          "文件的打开与关闭",
          "文件的读写操作",
          "文件的遍历与处理",
          "异常处理"
        ]
      },
      {
        week: 8,
        topic: "面向对象编程基础",
        content: [
          "类与对象的概念",
          "类的定义与使用",
          "继承与多态",
          "类的属性与方法"
        ]
      },
      {
        week: 9,
        topic: "Python与数据处理",
        content: [
          "NumPy库的基本使用",
          "Pandas库的基本使用",
          "数据的读取与存储",
          "简单的数据处理案例"
        ]
      },
      {
        week: 10,
        topic: "Python与数据可视化",
        content: [
          "Matplotlib库的基本使用",
          "常见图表的绘制",
          "图表的美化与定制",
          "数据可视化案例"
        ]
      },
      {
        week: 11,
        topic: "Python与Web scraping",
        content: [
          "网络数据获取的基本原理",
          "Requests库的使用",
          "BeautifulSoup库的使用",
          "简单的爬虫案例"
        ]
      },
      {
        week: 12,
        topic: "Python项目实战",
        content: [
          "项目选题与规划",
          "项目结构设计",
          "代码实现与测试",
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
          "Python学习资源推荐",
          "后续学习建议"
        ]
      }
    ],
    assessmentMethods: [
      { type: "平时作业", percentage: 20, description: "包括编程练习、小项目等" },
      { type: "实验报告", percentage: 20, description: "实验过程记录和代码分析" },
      { type: "项目作业", percentage: 30, description: "Python应用项目设计与实现" },
      { type: "期末考试", percentage: 30, description: "理论知识和编程技能考核" }
    ],
    teachingMethods: [
      "理论讲解与代码演示",
      "编程练习与实验操作",
      "小组讨论与协作",
      "线上资源学习与线下辅导"
    ],
    requiredMaterials: [
      "Python编程环境",
      "Jupyter Notebook",
      "NumPy、Pandas、Matplotlib等库",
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