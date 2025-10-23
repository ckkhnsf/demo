<template>
  <div class="course-card" @click="goToCourseDetail">
    <div class="course-cover">
      <img :src="course.coverImg" :alt="course.title">
      <div class="course-level" :class="levelClass">{{ course.level }}</div>
    </div>
    <div class="course-info">
      <h3 class="course-title">{{ course.title }}</h3>
      <p class="course-description">{{ course.description }}</p>
      <div class="course-meta">
        <span><i class="el-icon-time"></i> {{ course.duration }}</span>
        <span v-if="course.status">
          <i class="el-icon-s-data"></i>
          <span :class="statusClass">{{ statusText }}</span>
        </span>
        <span v-if="course.enrollDate">
          <i class="el-icon-date"></i> {{ course.enrollDate }}
        </span>
      </div>
      <div class="course-progress" v-if="course.status && course.status !== 'not-started'">
        <el-progress 
          :percentage="getCompletionPercentage" 
          :stroke-width="5" 
          :color="progressColor">
        </el-progress>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'CourseCard',
  props: {
    course: {
      type: Object,
      required: true
    }
  },
  computed: {
    ...mapGetters(['getCourseCompletionPercentage']),
    levelClass() {
      const levelMap = {
        '初级': 'beginner',
        '中级': 'intermediate',
        '高级': 'advanced'
      }
      return levelMap[this.course.level] || 'beginner'
    },
    statusClass() {
      const statusMap = {
        'not-started': 'status-not-started',
        'in-progress': 'status-in-progress',
        'completed': 'status-completed'
      }
      return statusMap[this.course.status] || ''
    },
    statusText() {
      const statusMap = {
        'not-started': '未开始',
        'in-progress': '学习中',
        'completed': '已完成'
      }
      return statusMap[this.course.status] || ''
    },
    progressColor() {
      const statusColorMap = {
        'in-progress': '#e6a23c',
        'completed': '#67c23a'
      }
      return statusColorMap[this.course.status] || '#409EFF'
    },
    getCompletionPercentage() {
      if (this.course.status === 'completed') {
        return 100
      } else if (this.course.status === 'in-progress') {
        return this.getCourseCompletionPercentage(this.course.id) || 0
      }
      return 0
    }
  },
  methods: {
    goToCourseDetail() {
      this.$router.push(`/course/${this.course.id}`)
    }
  }
}
</script>

<style lang="scss" scoped>
.course-card {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
  overflow: hidden;
  transition: all 0.3s;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  }
  
  .course-cover {
    position: relative;
    height: 160px;
    overflow: hidden;
    
    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform 0.5s;
    }
    
    &:hover img {
      transform: scale(1.05);
    }
    
    .course-level {
      position: absolute;
      top: 10px;
      right: 10px;
      padding: 2px 8px;
      border-radius: 10px;
      font-size: 12px;
      color: #fff;
      
      &.beginner {
        background-color: #67c23a;
      }
      
      &.intermediate {
        background-color: #e6a23c;
      }
      
      &.advanced {
        background-color: #f56c6c;
      }
    }
  }
  
  .course-info {
    padding: 15px;
    
    .course-title {
      margin: 0 0 10px;
      font-size: 16px;
      font-weight: 600;
      line-height: 1.4;
      height: 44px;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }
    
    .course-description {
      color: #666;
      font-size: 14px;
      line-height: 1.5;
      height: 42px;
      overflow: hidden;
      text-overflow: ellipsis;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      margin-bottom: 10px;
    }
    
    .course-meta {
      display: flex;
      justify-content: space-between;
      color: #999;
      font-size: 12px;
      margin-bottom: 10px;
      
      span {
        display: flex;
        align-items: center;
        
        i {
          margin-right: 4px;
        }
      }
      
      .status-not-started {
        color: #909399;
      }
      
      .status-in-progress {
        color: #e6a23c;
      }
      
      .status-completed {
        color: #67c23a;
      }
    }
    
    .course-progress {
      margin-top: 10px;
    }
  }
}
</style>
