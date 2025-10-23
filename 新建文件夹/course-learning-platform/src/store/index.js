import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    user: null,
    courses: [],
    myCourses: [],
    learningProgress: {}
  },
  mutations: {
    setUser(state, user) {
      state.user = user
    },
    setCourses(state, courses) {
      state.courses = courses
    },
    setMyCourses(state, courses) {
      state.myCourses = courses
    },
    updateLearningProgress(state, { courseId, chapterId, materialId, completed }) {
      if (!state.learningProgress[courseId]) {
        Vue.set(state.learningProgress, courseId, {})
      }
      
      if (!state.learningProgress[courseId][chapterId]) {
        Vue.set(state.learningProgress[courseId], chapterId, {})
      }
      
      Vue.set(state.learningProgress[courseId][chapterId], materialId, completed)
    },
    // 更新课程学习状态
    updateCourseStatus(state, { courseId, status }) {
      const courseIndex = state.myCourses.findIndex(course => course.id === courseId)
      if (courseIndex !== -1) {
        Vue.set(state.myCourses[courseIndex], 'status', status)
      }
    }
  },
  actions: {
    // 获取所有课程
    fetchCourses({ commit }) {
      // 模拟API请求
      setTimeout(() => {
        commit('setCourses', coursesData)
      }, 500)
    },
    // 获取我的课程
    fetchMyCourses({ commit }) {
      // 模拟API请求
      setTimeout(() => {
        commit('setMyCourses', myCoursesData)
      }, 500)
    },
    // 完成学习材料
    completeMaterial({ commit, state }, { courseId, chapterId, materialId }) {
      // 更新学习进度
      commit('updateLearningProgress', { 
        courseId, 
        chapterId, 
        materialId, 
        completed: true 
      })
      
      // 检查章节是否全部完成
      const chapterMaterials = coursesData
        .find(course => course.id === courseId)
        ?.chapters.find(chapter => chapter.id === chapterId)
        ?.materials || []
      
      const allMaterialsCompleted = chapterMaterials.every(material => 
        state.learningProgress[courseId]?.[chapterId]?.[material.id]
      )
      
      // 如果章节全部完成，检查课程是否全部完成
      if (allMaterialsCompleted) {
        const courseChapters = coursesData
          .find(course => course.id === courseId)
          ?.chapters || []
        
        const allChaptersCompleted = courseChapters.every(chapter => {
          const chapterMaterials = chapter.materials || []
          return chapterMaterials.every(material => 
            state.learningProgress[courseId]?.[chapter.id]?.[material.id]
          )
        })
        
        // 如果课程全部完成，更新课程状态
        if (allChaptersCompleted) {
          commit('updateCourseStatus', { courseId, status: 'completed' })
        } else {
          commit('updateCourseStatus', { courseId, status: 'in-progress' })
        }
      }
    }
  },
  getters: {
    // 获取用户已登录状态
    isLoggedIn: state => !!state.user,
    
    // 获取未学习的课程
    notStartedCourses: state => {
      return state.myCourses.filter(course => course.status === 'not-started')
    },
    
    // 获取学习中的课程
    inProgressCourses: state => {
      return state.myCourses.filter(course => course.status === 'in-progress')
    },
    
    // 获取已完成的课程
    completedCourses: state => {
      return state.myCourses.filter(course => course.status === 'completed')
    },
    
    // 获取章节完成状态
    getChapterStatus: state => (courseId, chapterId) => {
      const course = coursesData.find(c => c.id === courseId)
      if (!course) return 'not-started'
      
      const chapter = course.chapters.find(ch => ch.id === chapterId)
      if (!chapter) return 'not-started'
      
      const materials = chapter.materials || []
      if (materials.length === 0) return 'completed'
      
      const completedMaterials = materials.filter(material => 
        state.learningProgress[courseId]?.[chapterId]?.[material.id]
      ).length
      
      if (completedMaterials === 0) return 'not-started'
      if (completedMaterials === materials.length) return 'completed'
      return 'in-progress'
    },
    
    // 获取课程完成百分比
    getCourseCompletionPercentage: state => courseId => {
      const course = coursesData.find(c => c.id === courseId)
      if (!course) return 0
      
      let totalMaterials = 0
      let completedMaterials = 0
      
      course.chapters.forEach(chapter => {
        const materials = chapter.materials || []
        totalMaterials += materials.length
        
        materials.forEach(material => {
          if (state.learningProgress[courseId]?.[chapter.id]?.[material.id]) {
            completedMaterials++
          }
        })
      })
      
      return totalMaterials === 0 ? 0 : Math.round((completedMaterials / totalMaterials) * 100)
    }
  }
})

// 模拟数据
const coursesData = [
  {
    id: '1',
    title: 'Vue.js 基础入门到实战',
    description: '从零开始学习Vue.js框架，掌握前端开发技能',
    coverImg: 'https://cdn.pixabay.com/photo/2020/05/31/09/30/online-course-5241968_1280.jpg',
    level: '初级',
    duration: '20小时',
    chapters: [
      {
        id: '1-1',
        title: '第一章：Vue.js 介绍',
        description: '了解Vue.js框架的基本概念和优势',
        materials: [
          {
            id: '1-1-1',
            title: 'Vue.js简介',
            type: 'pdf',
            url: '/materials/vue-intro.pdf',
            duration: '15分钟'
          },
          {
            id: '1-1-2',
            title: 'Vue.js与其他框架对比',
            type: 'video',
            url: '/materials/vue-compare.mp4',
            duration: '30分钟'
          }
        ]
      },
      {
        id: '1-2',
        title: '第二章：Vue.js 基础语法',
        description: '学习Vue.js的基本语法和指令',
        materials: [
          {
            id: '1-2-1',
            title: 'Vue指令详解',
            type: 'pdf',
            url: '/materials/vue-directives.pdf',
            duration: '25分钟'
          },
          {
            id: '1-2-2',
            title: '模板语法实战',
            type: 'video',
            url: '/materials/vue-template.mp4',
            duration: '45分钟'
          },
          {
            id: '1-2-3',
            title: '计算属性与侦听器',
            type: 'ppt',
            url: '/materials/vue-computed.pptx',
            duration: '20分钟'
          }
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'React 全栈开发实战',
    description: '学习React全家桶，从入门到精通',
    coverImg: 'https://cdn.pixabay.com/photo/2016/11/23/14/45/coding-1853305_1280.jpg',
    level: '中级',
    duration: '30小时',
    chapters: [
      {
        id: '2-1',
        title: '第一章：React基础',
        description: '了解React的基本概念和工作原理',
        materials: [
          {
            id: '2-1-1',
            title: 'React简介',
            type: 'pdf',
            url: '/materials/react-intro.pdf',
            duration: '20分钟'
          },
          {
            id: '2-1-2',
            title: 'JSX语法详解',
            type: 'video',
            url: '/materials/react-jsx.mp4',
            duration: '40分钟'
          }
        ]
      },
      {
        id: '2-2',
        title: '第二章：React组件',
        description: '深入学习React组件的开发和使用',
        materials: [
          {
            id: '2-2-1',
            title: '函数组件vs类组件',
            type: 'pdf',
            url: '/materials/react-components.pdf',
            duration: '30分钟'
          },
          {
            id: '2-2-2',
            title: 'Hooks详解',
            type: 'video',
            url: '/materials/react-hooks.mp4',
            duration: '50分钟'
          }
        ]
      }
    ]
  },
  {
    id: '3',
    title: 'Python数据分析与可视化',
    description: '使用Python进行数据分析和可视化的实用技能',
    coverImg: 'https://cdn.pixabay.com/photo/2020/04/25/12/14/python-5090784_1280.jpg',
    level: '中级',
    duration: '25小时',
    chapters: [
      {
        id: '3-1',
        title: '第一章：Python基础回顾',
        description: '回顾Python的基本语法和数据结构',
        materials: [
          {
            id: '3-1-1',
            title: 'Python基础语法',
            type: 'pdf',
            url: '/materials/python-basics.pdf',
            duration: '30分钟'
          },
          {
            id: '3-1-2',
            title: 'Python数据结构',
            type: 'video',
            url: '/materials/python-data-structures.mp4',
            duration: '45分钟'
          }
        ]
      },
      {
        id: '3-2',
        title: '第二章：Pandas入门',
        description: '学习使用Pandas进行数据处理',
        materials: [
          {
            id: '3-2-1',
            title: 'Pandas基础操作',
            type: 'pdf',
            url: '/materials/pandas-basics.pdf',
            duration: '35分钟'
          },
          {
            id: '3-2-2',
            title: '数据清洗与预处理',
            type: 'video',
            url: '/materials/pandas-data-cleaning.mp4',
            duration: '55分钟'
          }
        ]
      }
    ]
  }
]

const myCoursesData = [
  {
    id: '1',
    title: 'Vue.js 基础入门到实战',
    description: '从零开始学习Vue.js框架，掌握前端开发技能',
    coverImg: 'https://cdn.pixabay.com/photo/2020/05/31/09/30/online-course-5241968_1280.jpg',
    level: '初级',
    duration: '20小时',
    enrollDate: '2023-10-15',
    status: 'in-progress'
  },
  {
    id: '2',
    title: 'React 全栈开发实战',
    description: '学习React全家桶，从入门到精通',
    coverImg: 'https://cdn.pixabay.com/photo/2016/11/23/14/45/coding-1853305_1280.jpg',
    level: '中级',
    duration: '30小时',
    enrollDate: '2023-09-20',
    status: 'not-started'
  },
  {
    id: '3',
    title: 'Python数据分析与可视化',
    description: '使用Python进行数据分析和可视化的实用技能',
    coverImg: 'https://cdn.pixabay.com/photo/2020/04/25/12/14/python-5090784_1280.jpg',
    level: '中级',
    duration: '25小时',
    enrollDate: '2023-08-05',
    status: 'completed'
  }
]
