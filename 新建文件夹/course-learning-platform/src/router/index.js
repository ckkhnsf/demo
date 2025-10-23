import Vue from 'vue'
import VueRouter from 'vue-router'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/views/Home.vue'),
    meta: { title: '首页' }
  },
  {
    path: '/course/:id',
    name: 'CourseDetail',
    component: () => import('@/views/CourseDetail.vue'),
    meta: { title: '课程详情' }
  },
  {
    path: '/learn/:courseId/chapter/:chapterId',
    name: 'ChapterLearn',
    component: () => import('@/views/ChapterLearn.vue'),
    meta: { title: '章节学习' }
  },
  {
    path: '/my-courses',
    name: 'MyCourses',
    component: () => import('@/views/MyCourses.vue'),
    meta: { title: '我的课程' }
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { title: '登录' }
  },
  {
    path: '*',
    name: '404',
    component: () => import('@/views/NotFound.vue'),
    meta: { title: '页面不存在' }
  }
]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

// 设置页面标题
router.beforeEach((to, from, next) => {
  document.title = to.meta.title ? `${to.meta.title} - 选课学习平台` : '选课学习平台'
  next()
})

export default router
