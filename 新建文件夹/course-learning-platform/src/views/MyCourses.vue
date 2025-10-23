<template>
  <div class="my-courses-page">
    <div class="page-container">
      <div class="page-header">
        <h1>我的课程</h1>
        <el-button type="primary" icon="el-icon-plus">添加课程</el-button>
      </div>
      
      <!-- 学习进度统计 -->
      <div class="stats-section">
        <el-row :gutter="20">
          <el-col :span="8">
            <div class="stat-card">
              <div class="stat-icon not-started">
                <i class="el-icon-s-opportunity"></i>
              </div>
              <div class="stat-content">
                <div class="stat-value">{{ notStartedCourses.length }}</div>
                <div class="stat-label">未开始课程</div>
              </div>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="stat-card">
              <div class="stat-icon in-progress">
                <i class="el-icon-s-flag"></i>
              </div>
              <div class="stat-content">
                <div class="stat-value">{{ inProgressCourses.length }}</div>
                <div class="stat-label">学习中课程</div>
              </div>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="stat-card">
              <div class="stat-icon completed">
                <i class="el-icon-s-claim"></i>
              </div>
              <div class="stat-content">
                <div class="stat-value">{{ completedCourses.length }}</div>
                <div class="stat-label">已完成课程</div>
              </div>
            </div>
          </el-col>
        </el-row>
      </div>
      
      <!-- 课程列表 -->
      <div class="courses-section">
        <el-tabs v-model="activeTab" type="card">
          <el-tab-pane label="全部课程" name="all">
            <div v-if="myCourses.length > 0">
              <el-row :gutter="20">
                <el-col :xs="24" :sm="12" :md="8" v-for="course in myCourses" :key="course.id">
                  <course-card :course="course"></course-card>
                </el-col>
              </el-row>
            </div>
            <div v-else class="empty-state">
              <img src="@/assets/images/empty.svg" alt="No courses" v-if="false">
              <i class="el-icon-notebook-2 empty-icon"></i>
              <p>您还没有添加任何课程</p>
              <el-button type="primary">浏览课程</el-button>
            </div>
          </el-tab-pane>
          
          <el-tab-pane label="未开始" name="not-started">
            <div v-if="notStartedCourses.length > 0">
              <el-row :gutter="20">
                <el-col :xs="24" :sm="12" :md="8" v-for="course in notStartedCourses" :key="course.id">
                  <course-card :course="course"></course-card>
                </el-col>
              </el-row>
            </div>
            <div v-else class="empty-state">
              <i class="el-icon-notebook-2 empty-icon"></i>
              <p>没有未开始的课程</p>
            </div>
          </el-tab-pane>
          
          <el-tab-pane label="学习中" name="in-progress">
            <div v-if="inProgressCourses.length > 0">
              <el-row :gutter="20">
                <el-col :xs="24" :sm="12" :md="8" v-for="course in inProgressCourses" :key="course.id">
                  <course-card :course="course"></course-card>
                </el-col>
              </el-row>
            </div>
            <div v-else class="empty-state">
              <i class="el-icon-notebook-2 empty-icon"></i>
              <p>没有正在学习的课程</p>
            </div>
          </el-tab-pane>
          
          <el-tab-pane label="已完成" name="completed">
            <div v-if="completedCourses.length > 0">
              <el-row :gutter="20">
                <el-col :xs="24" :sm="12" :md="8" v-for="course in completedCourses" :key="course.id">
                  <course-card :course="course"></course-card>
                </el-col>
              </el-row>
            </div>
            <div v-else class="empty-state">
              <i class="el-icon-notebook-2 empty-icon"></i>
              <p>没有已完成的课程</p>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>
    </div>
  </div>
</template>

<script>
import CourseCard from '@/components/course/CourseCard.vue'
import { mapState, mapGetters } from 'vuex'

export default {
  name: 'MyCourses',
  components: {
    CourseCard
  },
  data() {
    return {
      activeTab: 'all'
    }
  },
  computed: {
    ...mapState(['myCourses']),
    ...mapGetters([
      'notStartedCourses',
      'inProgressCourses',
      'completedCourses'
    ])
  },
  created() {
    this.$store.dispatch('fetchMyCourses')
  }
}
</script>

<style lang="scss" scoped>
.my-courses-page {
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
    
    h1 {
      margin: 0;
      font-size: 28px;
      font-weight: 600;
    }
  }
  
  .stats-section {
    margin-bottom: 30px;
    
    .stat-card {
      background-color: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
      padding: 20px;
      display: flex;
      align-items: center;
      
      .stat-icon {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 15px;
        
        i {
          font-size: 30px;
          color: #fff;
        }
        
        &.not-started {
          background-color: #909399;
        }
        
        &.in-progress {
          background-color: #e6a23c;
        }
        
        &.completed {
          background-color: #67c23a;
        }
      }
      
      .stat-content {
        .stat-value {
          font-size: 24px;
          font-weight: bold;
          margin-bottom: 5px;
        }
        
        .stat-label {
          color: #666;
          font-size: 14px;
        }
      }
    }
  }
  
  .courses-section {
    .empty-state {
      padding: 40px 0;
      text-align: center;
      
      .empty-icon {
        font-size: 60px;
        color: #dcdfe6;
        margin-bottom: 20px;
      }
      
      p {
        color: #909399;
        font-size: 16px;
        margin-bottom: 20px;
      }
    }
  }
}
</style>
