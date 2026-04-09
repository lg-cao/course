import React from 'react';

export default function Home() {
  // 课程数据
  const courses = [
    {
      id: 1,
      title: "Python基础",
      description: "介绍Python编程语言的基本概念、语法和应用，为数据分析打下基础。",
      image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Python%20programming%20code%20on%20screen%2C%20educational%20setting%2C%20clean%20modern%20design&image_size=landscape_4_3"
    },
    {
      id: 2,
      title: "数据分析技术",
      description: "学习数据分析的基本方法和工具，包括数据清洗、可视化和统计分析。",
      image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=data%20analysis%20dashboard%2C%20charts%20and%20graphs%2C%20modern%20interface&image_size=landscape_4_3"
    },
    {
      id: 3,
      title: "数据采集与处理",
      description: "掌握数据采集的方法和工具，学习如何处理和预处理各种类型的数据。",
      image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=data%20collection%20process%2C%20web%20scraping%2C%20data%20pipelines&image_size=landscape_4_3"
    },
    {
      id: 4,
      title: "供应链数据分析",
      description: "应用数据分析技术解决供应链管理中的问题，优化供应链流程。",
      image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=supply%20chain%20management%2C%20logistics%20data%2C%20network%20diagram&image_size=landscape_4_3"
    },
    {
      id: 5,
      title: "数据库原理与应用",
      description: "学习数据库的基本原理和SQL语言，掌握数据库设计和管理技能。",
      image: "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=database%20schema%2C%20SQL%20queries%2C%20data%20tables&image_size=landscape_4_3"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 导航栏 */}
      <nav className="bg-blue-900 text-white shadow-md">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="text-xl font-bold">操龙国 - 个人页面</div>
          <div className="hidden md:flex space-x-6">
            <a href="/" className="hover:text-blue-200 transition-colors">首页</a>
            <a href="#courses" className="hover:text-blue-200 transition-colors">课程</a>
            <a href="#about" className="hover:text-blue-200 transition-colors">关于我</a>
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

      {/* 个人信息展示 */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">操龙国</h1>
          <p className="text-xl md:text-2xl mb-6">广东科学技术职业学院 | 商学院 | 商务数据分析与应用专业</p>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            专注于数据分析、数据科学和供应链管理领域的教学与研究，致力于培养具有数据分析能力的高素质技术技能型人才。
          </p>
        </div>
      </section>

      {/* 课程列表 */}
      <section id="courses" className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-blue-900">我的课程</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div key={course.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 text-blue-900">{course.title}</h3>
                  <p className="text-gray-600 mb-4">{course.description}</p>
                  <a 
                    href={`/courses/${course.id}`} 
                    className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                  >
                    查看详情
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 关于我 */}
      <section id="about" className="py-16 bg-gray-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-blue-900">关于我</h2>
          <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <p className="text-gray-700 mb-4">
              我是操龙国，广东科学技术职业学院商学院商务数据分析与应用专业的教师。拥有多年的教学经验和行业实践经验，主要研究方向包括数据分析、数据挖掘和供应链管理。
            </p>
            <p className="text-gray-700 mb-4">
              我致力于将理论知识与实践应用相结合，培养学生的数据分析能力和解决实际问题的能力。通过案例教学、项目实践等方式，让学生在真实场景中学习和应用数据分析技术。
            </p>
            <p className="text-gray-700">
              后续将补充更多个人信息和教学成果，敬请期待。
            </p>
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