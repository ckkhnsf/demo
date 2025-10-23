<template>
  <div class="home-page">
    <div class="banner">
      <div class="banner-content">
        <h1>提升自我，从学习开始</h1>
        <p>海量优质课程，助你实现职业梦想</p>
        <el-button type="primary" size="large" @click="$router.push('/my-courses')">立即学习</el-button>
      </div>
    </div>
    
    <div class="page-container">
      <!-- 课程分类 -->
      <div class="category-section">
        <div class="section-header">
          <h2>课程分类</h2>
          <el-button type="text">查看全部 <i class="el-icon-arrow-right"></i></el-button>
        </div>
        <div class="category-list">
          <div class="category-item" v-for="(category, index) in categories" :key="index">
            <div class="category-icon">
              <i :class="category.icon"></i>
            </div>
            <div class="category-name">{{ category.name }}</div>
          </div>
        </div>
      </div>
      
      <!-- 推荐课程 -->
      <div class="course-section">
        <div class="section-header">
          <h2>推荐课程</h2>
          <el-button type="text">查看全部 <i class="el-icon-arrow-right"></i></el-button>
        </div>
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12" :md="8" v-for="course in recommendedCourses" :key="course.id">
            <course-card :course="course"></course-card>
          </el-col>
        </el-row>
      </div>
      
      <!-- 最新课程 -->
      <div class="course-section">
        <div class="section-header">
          <h2>最新课程</h2>
          <el-button type="text">查看全部 <i class="el-icon-arrow-right"></i></el-button>
        </div>
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12" :md="8" v-for="course in latestCourses" :key="course.id">
            <course-card :course="course"></course-card>
          </el-col>
        </el-row>
      </div>
      
      <!-- 学习路径 -->
      <div class="learning-path-section">
        <div class="section-header">
          <h2>学习路径</h2>
          <el-button type="text">查看全部 <i class="el-icon-arrow-right"></i></el-button>
        </div>
        <el-row :gutter="20">
          <el-col :xs="24" :sm="12" :md="8" v-for="(path, index) in learningPaths" :key="index">
            <div class="learning-path-card">
              <div class="path-header">
                <i :class="path.icon"></i>
                <h3>{{ path.title }}</h3>
              </div>
              <div class="path-content">
                <p>{{ path.description }}</p>
                <div class="path-stats">
                  <span><i class="el-icon-time"></i> {{ path.duration }}</span>
                  <span><i class="el-icon-notebook-1"></i> {{ path.courseCount }}门课程</span>
                </div>
              </div>
              <div class="path-footer">
                <el-button type="primary" plain>查看路径</el-button>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
    </div>
  </div>
</template>

<script>
import CourseCard from '@/components/course/CourseCard.vue'
import { mapState } from 'vuex'

export default {
  name: 'Home',
  components: {
    CourseCard
  },
  data() {
    return {
      categories: [
        { name: '前端开发', icon: 'el-icon-s-platform' },
        { name: '后端开发', icon: 'el-icon-s-cooperation' },
        { name: '移动开发', icon: 'el-icon-mobile-phone' },
        { name: '数据科学', icon: 'el-icon-s-data' },
        { name: '云计算', icon: 'el-icon-cloudy' },
        { name: '人工智能', icon: 'el-icon-cpu' },
        { name: '设计创意', icon: 'el-icon-brush' },
        { name: '产品运营', icon: 'el-icon-s-marketing' }
      ],
      learningPaths: [
        {
          title: '前端工程师成长路径',
          description: '从零基础到高级前端工程师的完整学习路线',
          icon: 'el-icon-s-platform',
          duration: '6个月',
          courseCount: 12
        },
        {
          title: 'Python全栈开发路径',
          description: '掌握Python开发技能，成为全栈开发工程师',
          icon: 'el-icon-s-cooperation',
          duration: '8个月',
          courseCount: 15
        },
        {
          title: '数据分析师成长路径',
          description: '从数据处理到可视化分析的完整技能培养',
          icon: 'el-icon-s-data',
          duration: '5个月',
          courseCount: 10
        }
      ]
    }
  },
  computed: {
    ...mapState(['courses']),
    recommendedCourses() {
      return this.courses.slice(0, 3)
    },
    latestCourses() {
      return [...this.courses].reverse().slice(0, 3)
    }
  },
  created() {
    this.$store.dispatch('fetchCourses')
  }
}
</script>

<style lang="scss" scoped>
.home-page {
  .banner {
    height: 400px;
    background-image: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    background-size: cover;
    background-position: center;
    color: #fff;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    margin-bottom: 40px;
    
    .banner-content {
      max-width: 800px;
      padding: 0 20px;
      
      h1 {
        font-size: 36px;
        margin-bottom: 20px;
        font-weight: 600;
      }
      
      p {
        font-size: 18px;
        margin-bottom: 30px;
        opacity: 0.9;
      }
    }
  }
  
  .section-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    
    h2 {
      font-size: 24px;
      font-weight: 600;
      margin: 0;
    }
  }
  
  .category-section {
    margin-bottom: 40px;
  }
  
  .category-list {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    
    .category-item {
      width: 120px;
      height: 120px;
      background-color: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      margin-bottom: 20px;
      cursor: pointer;
      transition: all 0.3s;
      
      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
      }
      
      .category-icon {
        font-size: 36px;
        color: #409EFF;
        margin-bottom: 10px;
      }
      
      .category-name {
        font-size: 16px;
        font-weight: 500;
      }
    }
  }
  
  .course-section {
    margin-bottom: 40px;
  }
  
  .learning-path-section {
    margin-bottom: 40px;
    
    .learning-path-card {
      background-color: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
      padding: 20px;
      margin-bottom: 20px;
      transition: all 0.3s;
      
      &:hover {
        transform: translateY(-5px);
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
      }
      
      .path-header {
        display: flex;
        align-items: center;
        margin-bottom: 15px;
        
        i {
          font-size: 24px;
          color: #409EFF;
          margin-right: 10px;
        }
        
        h3 {
          margin: 0;
          font-size: 18px;
          font-weight: 600;
        }
      }
      
      .path-content {
        p {
          color: #666;
          margin-bottom: 15px;
          line-height: 1.6;
        }
        
        .path-stats {
          display: flex;
          margin-bottom: 15px;
          
          span {
            margin-right: 15px;
            color: #999;
            font-size: 14px;
            
            i {
              margin-right: 5px;
            }
          }
        }
      }
      
      .path-footer {
        text-align: right;
      }
    }
  }
}
</style>
