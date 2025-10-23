<template>
  <div class="course-detail-page">
    <div class="page-container">
      <div v-if="loading" class="loading-container">
        <el-skeleton :rows="10" animated />
      </div>
      
      <div v-else-if="course" class="course-content">
        <!-- 课程头部信息 -->
        <div class="course-header">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item :to="{ path: '/my-courses' }">我的课程</el-breadcrumb-item>
            <el-breadcrumb-item>{{ course.title }}</el-breadcrumb-item>
          </el-breadcrumb>
          
          <div class="course-banner">
            <div class="course-info">
              <h1>{{ course.title }}</h1>
              <p class="course-description">{{ course.description }}</p>
              <div class="course-meta">
                <span><i class="el-icon-time"></i> {{ course.duration }}</span>
                <span><i class="el-icon-medal"></i> {{ course.level }}</span>
                <span v-if="courseStatus">
                  <i class="el-icon-s-data"></i>
                  <span :class="`status-${courseStatus}`">{{ getStatusText(courseStatus) }}</span>
                </span>
              </div>
            </div>
            <div class="course-cover">
              <img :src="course.coverImg" :alt="course.title">
            </div>
          </div>
          
          <div class="course-progress-bar" v-if="courseStatus && courseStatus !== 'not-started'">
            <div class="progress-text">
              学习进度: <span class="progress-percentage">{{ completionPercentage }}%</span>
            </div>
            <el-progress 
              :percentage="completionPercentage" 
              :stroke-width="15" 
              :color="progressColor">
            </el-progress>
          </div>
        </div>
        
        <!-- 课程章节列表 -->
        <div class="course-chapters">
          <h2>课程章节</h2>
          
          <el-collapse v-model="activeChapters">
            <el-collapse-item 
              v-for="chapter in course.chapters" 
              :key="chapter.id" 
              :name="chapter.id"
            >
              <template slot="title">
                <div class="chapter-title">
                  <span>{{ chapter.title }}</span>
                  <span class="chapter-status" :class="getChapterStatusClass(chapter.id)">
                    {{ getChapterStatusText(chapter.id) }}
                  </span>
                </div>
              </template>
              
              <div class="chapter-content">
                <p class="chapter-description">{{ chapter.description }}</p>
                
                <div class="materials-list">
                  <div 
                    v-for="material in chapter.materials" 
                    :key="material.id" 
                    class="material-item"
                    :class="{ 'material-completed': isMaterialCompleted(chapter.id, material.id) }"
                    @click="startLearning(chapter.id, material.id)"
                  >
                    <div class="material-icon">
                      <i :class="getMaterialIcon(material.type)"></i>
                    </div>
                    <div class="material-info">
                      <div class="material-title">{{ material.title }}</div>
                      <div class="material-meta">
                        <span class="material-type" :class="`material-${material.type}`">
                          {{ getMaterialTypeText(material.type) }}
                        </span>
                        <span class="material-duration">
                          <i class="el-icon-time"></i> {{ material.duration }}
                        </span>
                      </div>
                    </div>
                    <div class="material-status">
                      <el-button 
                        size="small" 
                        :type="isMaterialCompleted(chapter.id, material.id) ? 'success' : 'primary'"
                        :icon="isMaterialCompleted(chapter.id, material.id) ? 'el-icon-check' : 'el-icon-video-play'"
                      >
                        {{ isMaterialCompleted(chapter.id, material.id) ? '已学习' : '开始学习' }}
                      </el-button>
                    </div>
                  </div>
                </div>
              </div>
            </el-collapse-item>
          </el-collapse>
        </div>
      </div>
      
      <div v-else class="error-container">
        <i class="el-icon-warning-outline"></i>
        <p>课程不存在或已被删除</p>
        <el-button type="primary" @click="$router.push('/my-courses')">返回我的课程</el-button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'

export default {
  name: 'CourseDetail',
  data() {
    return {
      loading: true,
      course: null,
      activeChapters: []
    }
  },
  computed: {
    ...mapState(['courses', 'myCourses', 'learningProgress']),
    ...mapGetters(['getChapterStatus', 'getCourseCompletionPercentage']),
    courseId() {
      return this.$route.params.id
    },
    courseStatus() {
      const myCourse = this.myCourses.find(c => c.id === this.courseId)
      return myCourse ? myCourse.status : null
    },
    completionPercentage() {
      return this.getCourseCompletionPercentage(this.courseId)
    },
    progressColor() {
      const statusColorMap = {
        'in-progress': '#e6a23c',
        'completed': '#67c23a'
      }
      return statusColorMap[this.courseStatus] || '#409EFF'
    }
  },
  methods: {
    fetchCourseData() {
      this.loading = true
      
      // 模拟API请求
      setTimeout(() => {
        this.course = this.courses.find(c => c.id === this.courseId)
        this.loading = false
        
        // 默认展开第一个章节
        if (this.course && this.course.chapters.length > 0) {
          this.activeChapters = [this.course.chapters[0].id]
        }
      }, 500)
    },
    getStatusText(status) {
      const statusMap = {
        'not-started': '未开始',
        'in-progress': '学习中',
        'completed': '已完成'
      }
      return statusMap[status] || ''
    },
    getChapterStatusClass(chapterId) {
      const status = this.getChapterStatus(this.courseId, chapterId)
      return `status-${status}`
    },
    getChapterStatusText(chapterId) {
      const status = this.getChapterStatus(this.courseId, chapterId)
      const statusMap = {
        'not-started': '未开始',
        'in-progress': '学习中',
        'completed': '已完成'
      }
      return statusMap[status] || ''
    },
    getMaterialIcon(type) {
      const iconMap = {
        'pdf': 'el-icon-document',
        'video': 'el-icon-video-camera',
        'ppt': 'el-icon-picture'
      }
      return iconMap[type] || 'el-icon-document'
    },
    getMaterialTypeText(type) {
      const typeMap = {
        'pdf': 'PDF文档',
        'video': '视频',
        'ppt': '幻灯片'
      }
      return typeMap[type] || '文档'
    },
    isMaterialCompleted(chapterId, materialId) {
      return !!this.learningProgress[this.courseId]?.[chapterId]?.[materialId]
    },
    startLearning(chapterId, materialId) {
      this.$router.push(`/learn/${this.courseId}/chapter/${chapterId}?material=${materialId}`)
    }
  },
  created() {
    // 确保课程数据已加载
    if (this.courses.length === 0) {
      this.$store.dispatch('fetchCourses').then(() => {
        this.fetchCourseData()
      })
    } else {
      this.fetchCourseData()
    }
    
    // 确保我的课程数据已加载
    if (this.myCourses.length === 0) {
      this.$store.dispatch('fetchMyCourses')
    }
  }
}
</script>

<style lang="scss" scoped>
.course-detail-page {
  .loading-container, .error-container {
    padding: 40px 0;
    text-align: center;
    
    i {
      font-size: 60px;
      color: #909399;
      margin-bottom: 20px;
    }
    
    p {
      color: #606266;
      font-size: 16px;
      margin-bottom: 20px;
    }
  }
  
  .course-header {
    margin-bottom: 30px;
    
    .el-breadcrumb {
      margin-bottom: 20px;
    }
    
    .course-banner {
      display: flex;
      background-color: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
      overflow: hidden;
      margin-bottom: 20px;
      
      .course-info {
        flex: 1;
        padding: 30px;
        
        h1 {
          margin: 0 0 15px;
          font-size: 24px;
          font-weight: 600;
        }
        
        .course-description {
          color: #606266;
          margin-bottom: 20px;
          line-height: 1.6;
        }
        
        .course-meta {
          display: flex;
          flex-wrap: wrap;
          
          span {
            margin-right: 20px;
            display: flex;
            align-items: center;
            color: #909399;
            
            i {
              margin-right: 5px;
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
      }
      
      .course-cover {
        width: 300px;
        
        img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        
        @media (max-width: 768px) {
          display: none;
        }
      }
    }
    
    .course-progress-bar {
      background-color: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
      padding: 20px;
      
      .progress-text {
        margin-bottom: 10px;
        font-weight: 500;
        
        .progress-percentage {
          color: #409EFF;
          font-weight: bold;
        }
      }
    }
  }
  
  .course-chapters {
    h2 {
      margin-bottom: 20px;
      font-size: 20px;
      font-weight: 600;
    }
    
    .chapter-title {
      display: flex;
      align-items: center;
      
      .chapter-status {
        margin-left: 10px;
        padding: 2px 8px;
        border-radius: 10px;
        font-size: 12px;
        
        &.status-not-started {
          background-color: #f4f4f5;
          color: #909399;
        }
        
        &.status-in-progress {
          background-color: #fdf6ec;
          color: #e6a23c;
        }
        
        &.status-completed {
          background-color: #f0f9eb;
          color: #67c23a;
        }
      }
    }
    
    .chapter-content {
      .chapter-description {
        color: #606266;
        margin-bottom: 15px;
        line-height: 1.6;
      }
      
      .materials-list {
        .material-item {
          display: flex;
          align-items: center;
          background-color: #f5f7fa;
          border-radius: 4px;
          padding: 15px;
          margin-bottom: 10px;
          cursor: pointer;
          transition: all 0.3s;
          
          &:hover {
            background-color: #ecf5ff;
          }
          
          &.material-completed {
            background-color: #f0f9eb;
            
            .material-icon {
              background-color: #67c23a;
            }
          }
          
          .material-icon {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background-color: #409EFF;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 15px;
            
            i {
              color: #fff;
              font-size: 20px;
            }
          }
          
          .material-info {
            flex: 1;
            
            .material-title {
              font-weight: 500;
              margin-bottom: 5px;
            }
            
            .material-meta {
              display: flex;
              align-items: center;
              font-size: 12px;
              color: #909399;
              
              .material-type {
                padding: 2px 6px;
                border-radius: 4px;
                margin-right: 10px;
                color: #fff;
                
                &.material-pdf {
                  background-color: #f56c6c;
                }
                
                &.material-video {
                  background-color: #409EFF;
                }
                
                &.material-ppt {
                  background-color: #e6a23c;
                }
              }
              
              .material-duration {
                i {
                  margin-right: 3px;
                }
              }
            }
          }
          
          .material-status {
            margin-left: 15px;
          }
        }
      }
    }
  }
}
</style>
