import React from 'react';
import { useParams } from 'react-router-dom';

export default function CourseDetail() {
  const { courseId } = useParams<{ courseId: string }>();

  // 课程数据 - 后续可以从数据文件或API获取
  const courses = {
    '1': {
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
    },
    '2': {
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
    },
    '3': {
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
    },
    '4': {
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
    },
    '5': {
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
    }
  };

  // 根据courseId获取对应的课程数据
  const course = courses[courseId || '1'];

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