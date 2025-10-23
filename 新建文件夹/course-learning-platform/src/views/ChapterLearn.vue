<template>
  <div class="chapter-learn-page">
    <div class="page-container">
      <div v-if="loading" class="loading-container">
        <el-skeleton :rows="10" animated />
      </div>
      
      <div v-else-if="course && chapter" class="learn-content">
        <!-- 导航和标题 -->
        <div class="learn-header">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item :to="{ path: '/my-courses' }">我的课程</el-breadcrumb-item>
            <el-breadcrumb-item :to="{ path: `/course/${courseId}` }">{{ course.title }}</el-breadcrumb-item>
            <el-breadcrumb-item>{{ chapter.title }}</el-breadcrumb-item>
          </el-breadcrumb>
          
          <h1 class="chapter-title">{{ chapter.title }}</h1>
          <p class="chapter-description">{{ chapter.description }}</p>
        </div>
        
        <!-- 学习进度 -->
        <div class="learning-progress">
          <div class="progress-info">
            <span>学习进度：</span>
            <span class="progress-text">{{ completedMaterialsCount }}/{{ chapter.materials.length }} 个资料</span>
          </div>
          <el-progress 
            :percentage="chapterCompletionPercentage" 
            :stroke-width="10" 
            :color="progressColor">
          </el-progress>
        </div>
        
        <!-- 学习内容区域 -->
        <div class="learning-container">
          <div class="materials-sidebar">
            <h3>学习资料</h3>
            <div class="materials-list">
              <div 
                v-for="material in chapter.materials" 
                :key="material.id" 
                class="material-item"
                :class="{ 
                  'active': currentMaterial && currentMaterial.id === material.id,
                  'completed': isMaterialCompleted(material.id)
                }"
                @click="switchMaterial(material.id)"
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
                  <i class="el-icon-check" v-if="isMaterialCompleted(material.id)"></i>
                </div>
              </div>
            </div>
          </div>
          
          <div class="material-content">
            <div v-if="currentMaterial" class="material-viewer">
              <div class="material-header">
                <h2>{{ currentMaterial.title }}</h2>
                <div class="material-meta">
                  <span class="material-type" :class="`material-${currentMaterial.type}`">
                    {{ getMaterialTypeText(currentMaterial.type) }}
                  </span>
                  <span class="material-duration">
                    <i class="el-icon-time"></i> {{ currentMaterial.duration }}
                  </span>
                </div>
              </div>
              
              <div class="material-display">
                <!-- PDF 查看器 -->
                <div v-if="currentMaterial.type === 'pdf'" class="pdf-viewer">
                  <div class="pdf-placeholder">
                    <i class="el-icon-document"></i>
                    <p>PDF文档: {{ currentMaterial.title }}</p>
                    <p class="file-path">{{ currentMaterial.url }}</p>
                  </div>
                </div>
                
                <!-- 视频播放器 -->
                <div v-else-if="currentMaterial.type === 'video'" class="video-viewer">
                  <div class="video-placeholder">
                    <i class="el-icon-video-play"></i>
                    <p>视频: {{ currentMaterial.title }}</p>
                    <p class="file-path">{{ currentMaterial.url }}</p>
                  </div>
                </div>
                
                <!-- PPT 查看器 -->
                <div v-else-if="currentMaterial.type === 'ppt'" class="ppt-viewer">
                  <div class="ppt-placeholder">
                    <i class="el-icon-picture"></i>
                    <p>幻灯片: {{ currentMaterial.title }}</p>
                    <p class="file-path">{{ currentMaterial.url }}</p>
                  </div>
                </div>
                
                <!-- 其他类型资料 -->
                <div v-else class="default-viewer">
                  <div class="default-placeholder">
                    <i class="el-icon-document"></i>
                    <p>文档: {{ currentMaterial.title }}</p>
                    <p class="file-path">{{ currentMaterial.url }}</p>
                  </div>
                </div>
              </div>
              
              <div class="material-actions">
                <el-button 
                  type="success" 
                  :disabled="isMaterialCompleted(currentMaterial.id)"
                  @click="completeMaterial"
                >
                  {{ isMaterialCompleted(currentMaterial.id) ? '已完成学习' : '完成学习' }}
                </el-button>
                
                <div class="navigation-buttons">
                  <el-button 
                    icon="el-icon-arrow-left" 
                    @click="navigateToPrevMaterial"
                    :disabled="!hasPrevMaterial"
                  >
                    上一个资料
                  </el-button>
                  <el-button 
                    type="primary" 
                    @click="navigateToNextMaterial"
                    :disabled="!hasNextMaterial && !hasNextChapter"
                  >
                    {{ hasNextMaterial ? '下一个资料' : '下一章节' }}
                    <i class="el-icon-arrow-right"></i>
                  </el-button>
                </div>
              </div>
            </div>
            
            <div v-else class="no-material-selected">
              <i class="el-icon-document"></i>
              <p>请选择一个学习资料开始学习</p>
            </div>
          </div>
        </div>
      </div>
      
      <div v-else class="error-container">
        <i class="el-icon-warning-outline"></i>
        <p>课程或章节不存在</p>
        <el-button type="primary" @click="$router.push('/my-courses')">返回我的课程</el-button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'ChapterLearn',
  data() {
    return {
      loading: true,
      course: null,
      chapter: null,
      currentMaterial: null
    }
  },
  computed: {
    ...mapState(['courses', 'learningProgress']),
    courseId() {
      return this.$route.params.courseId
    },
    chapterId() {
      return this.$route.params.chapterId
    },
    materialId() {
      return this.$route.query.material
    },
    // 章节完成百分比
    chapterCompletionPercentage() {
      if (!this.chapter || this.chapter.materials.length === 0) return 0
      
      return Math.round((this.completedMaterialsCount / this.chapter.materials.length) * 100)
    },
    // 已完成的资料数量
    completedMaterialsCount() {
      if (!this.chapter) return 0
      
      return this.chapter.materials.filter(material => 
        this.isMaterialCompleted(material.id)
      ).length
    },
    // 进度条颜色
    progressColor() {
      if (this.chapterCompletionPercentage === 100) {
        return '#67c23a'
      } else if (this.chapterCompletionPercentage > 0) {
        return '#e6a23c'
      }
      return '#409EFF'
    },
    // 当前资料在章节中的索引
    currentMaterialIndex() {
      if (!this.currentMaterial || !this.chapter) return -1
      
      return this.chapter.materials.findIndex(m => m.id === this.currentMaterial.id)
    },
    // 是否有上一个资料
    hasPrevMaterial() {
      return this.currentMaterialIndex > 0
    },
    // 是否有下一个资料
    hasNextMaterial() {
      return this.currentMaterialIndex < this.chapter.materials.length - 1
    },
    // 当前章节在课程中的索引
    currentChapterIndex() {
      if (!this.chapter || !this.course) return -1
      
      return this.course.chapters.findIndex(ch => ch.id === this.chapter.id)
    },
    // 是否有下一章节
    hasNextChapter() {
      return this.currentChapterIndex < this.course.chapters.length - 1
    },
    // 下一章节ID
    nextChapterId() {
      if (!this.hasNextChapter) return null
      
      return this.course.chapters[this.currentChapterIndex + 1].id
    }
  },
  methods: {
    // 加载课程和章节数据
    fetchData() {
      this.loading = true
      
      // 模拟API请求
      setTimeout(() => {
        this.course = this.courses.find(c => c.id === this.courseId)
        
        if (this.course) {
          this.chapter = this.course.chapters.find(ch => ch.id === this.chapterId)
          
          if (this.chapter) {
            // 如果URL中有指定资料ID，则加载该资料
            if (this.materialId) {
              this.currentMaterial = this.chapter.materials.find(m => m.id === this.materialId)
            } 
            // 否则加载第一个资料
            else if (this.chapter.materials.length > 0) {
              this.currentMaterial = this.chapter.materials[0]
            }
          }
        }
        
        this.loading = false
      }, 500)
    },
    // 切换学习资料
    switchMaterial(materialId) {
      if (!this.chapter) return
      
      const material = this.chapter.materials.find(m => m.id === materialId)
      if (material) {
        this.currentMaterial = material
        
        // 更新URL，但不重新加载页面
        this.$router.replace({
          path: this.$route.path,
          query: { material: materialId }
        })
      }
    },
    // 完成当前资料学习
    completeMaterial() {
      if (!this.currentMaterial) return
      
      this.$store.dispatch('completeMaterial', {
        courseId: this.courseId,
        chapterId: this.chapterId,
        materialId: this.currentMaterial.id
      })
      
      this.$message.success('恭喜你完成了学习！')
      
      // 如果有下一个资料，自动提示是否继续学习
      if (this.hasNextMaterial) {
        this.$confirm('是否继续学习下一个资料？', '提示', {
          confirmButtonText: '继续学习',
          cancelButtonText: '稍后学习',
          type: 'info'
        }).then(() => {
          this.navigateToNextMaterial()
        }).catch(() => {})
      } 
      // 如果当前章节的所有资料都已完成，提示是否进入下一章节
      else if (this.hasNextChapter && this.completedMaterialsCount === this.chapter.materials.length) {
        this.$confirm('恭喜你完成了本章节的学习！是否进入下一章节？', '提示', {
          confirmButtonText: '进入下一章节',
          cancelButtonText: '稍后学习',
          type: 'success'
        }).then(() => {
          this.navigateToNextChapter()
        }).catch(() => {})
      }
      // 如果所有章节都已完成
      else if (!this.hasNextChapter && this.completedMaterialsCount === this.chapter.materials.length) {
        this.$alert('恭喜你完成了整个课程的学习！', '课程完成', {
          confirmButtonText: '返回课程详情',
          callback: () => {
            this.$router.push(`/course/${this.courseId}`)
          }
        })
      }
    },
    // 导航到上一个资料
    navigateToPrevMaterial() {
      if (!this.hasPrevMaterial) return
      
      const prevMaterial = this.chapter.materials[this.currentMaterialIndex - 1]
      this.switchMaterial(prevMaterial.id)
    },
    // 导航到下一个资料
    navigateToNextMaterial() {
      if (this.hasNextMaterial) {
        const nextMaterial = this.chapter.materials[this.currentMaterialIndex + 1]
        this.switchMaterial(nextMaterial.id)
      } else if (this.hasNextChapter) {
        this.navigateToNextChapter()
      }
    },
    // 导航到下一章节
    navigateToNextChapter() {
      if (!this.hasNextChapter) return
      
      const nextChapter = this.course.chapters[this.currentChapterIndex + 1]
      if (nextChapter && nextChapter.materials.length > 0) {
        this.$router.push(`/learn/${this.courseId}/chapter/${nextChapter.id}?material=${nextChapter.materials[0].id}`)
      }
    },
    // 检查资料是否已完成
    isMaterialCompleted(materialId) {
      return !!this.learningProgress[this.courseId]?.[this.chapterId]?.[materialId]
    },
    // 获取资料类型图标
    getMaterialIcon(type) {
      const iconMap = {
        'pdf': 'el-icon-document',
        'video': 'el-icon-video-camera',
        'ppt': 'el-icon-picture'
      }
      return iconMap[type] || 'el-icon-document'
    },
    // 获取资料类型文本
    getMaterialTypeText(type) {
      const typeMap = {
        'pdf': 'PDF文档',
        'video': '视频',
        'ppt': '幻灯片'
      }
      return typeMap[type] || '文档'
    }
  },
  created() {
    // 确保课程数据已加载
    if (this.courses.length === 0) {
      this.$store.dispatch('fetchCourses').then(() => {
        this.fetchData()
      })
    } else {
      this.fetchData()
    }
  },
  watch: {
    // 监听路由参数变化，重新加载数据
    '$route'(to, from) {
      if (to.params.courseId !== from.params.courseId || 
          to.params.chapterId !== from.params.chapterId) {
        this.fetchData()
      } else if (to.query.material !== from.query.material) {
        this.switchMaterial(to.query.material)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.chapter-learn-page {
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
  
  .learn-header {
    margin-bottom: 20px;
    
    .el-breadcrumb {
      margin-bottom: 15px;
    }
    
    .chapter-title {
      font-size: 24px;
      font-weight: 600;
      margin: 0 0 10px;
    }
    
    .chapter-description {
      color: #606266;
      line-height: 1.6;
    }
  }
  
  .learning-progress {
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    padding: 15px;
    margin-bottom: 20px;
    
    .progress-info {
      display: flex;
      align-items: center;
      margin-bottom: 10px;
      
      .progress-text {
        font-weight: 500;
        color: #409EFF;
      }
    }
  }
  
  .learning-container {
    display: flex;
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
    overflow: hidden;
    
    @media (max-width: 768px) {
      flex-direction: column;
    }
    
    .materials-sidebar {
      width: 300px;
      background-color: #f5f7fa;
      border-right: 1px solid #ebeef5;
      
      @media (max-width: 768px) {
        width: 100%;
        border-right: none;
        border-bottom: 1px solid #ebeef5;
      }
      
      h3 {
        padding: 15px;
        margin: 0;
        font-size: 16px;
        border-bottom: 1px solid #ebeef5;
      }
      
      .materials-list {
        height: calc(100vh - 300px);
        overflow-y: auto;
        
        @media (max-width: 768px) {
          height: auto;
          max-height: 300px;
        }
        
        .material-item {
          display: flex;
          align-items: center;
          padding: 15px;
          border-bottom: 1px solid #ebeef5;
          cursor: pointer;
          transition: all 0.3s;
          
          &:hover {
            background-color: #ecf5ff;
          }
          
          &.active {
            background-color: #ecf5ff;
            border-left: 3px solid #409EFF;
          }
          
          &.completed {
            background-color: #f0f9eb;
            
            &.active {
              background-color: #f0f9eb;
              border-left: 3px solid #67c23a;
            }
          }
          
          .material-icon {
            width: 30px;
            height: 30px;
            border-radius: 50%;
            background-color: #409EFF;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-right: 10px;
            
            i {
              color: #fff;
              font-size: 16px;
            }
          }
          
          .material-info {
            flex: 1;
            
            .material-title {
              font-weight: 500;
              margin-bottom: 5px;
              font-size: 14px;
            }
            
            .material-meta {
              display: flex;
              align-items: center;
              font-size: 12px;
              color: #909399;
              
              .material-type {
                padding: 1px 4px;
                border-radius: 2px;
                margin-right: 8px;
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
            margin-left: 10px;
            
            i {
              color: #67c23a;
            }
          }
        }
      }
    }
    
    .material-content {
      flex: 1;
      padding: 20px;
      
      .material-header {
        margin-bottom: 20px;
        
        h2 {
          font-size: 20px;
          font-weight: 600;
          margin: 0 0 10px;
        }
        
        .material-meta {
          display: flex;
          align-items: center;
          
          .material-type {
            padding: 2px 8px;
            border-radius: 4px;
            margin-right: 15px;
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
            color: #909399;
            
            i {
              margin-right: 5px;
            }
          }
        }
      }
      
      .material-display {
        background-color: #f5f7fa;
        border-radius: 4px;
        height: calc(100vh - 400px);
        min-height: 400px;
        margin-bottom: 20px;
        overflow: hidden;
        
        .pdf-viewer,
        .video-viewer,
        .ppt-viewer,
        .default-viewer {
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          
          .pdf-placeholder,
          .video-placeholder,
          .ppt-placeholder,
          .default-placeholder {
            text-align: center;
            
            i {
              font-size: 60px;
              color: #909399;
              margin-bottom: 15px;
            }
            
            p {
              color: #606266;
              font-size: 16px;
              margin-bottom: 10px;
            }
            
            .file-path {
              color: #909399;
              font-size: 14px;
            }
          }
        }
      }
      
      .material-actions {
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .navigation-buttons {
          display: flex;
          gap: 10px;
        }
      }
      
      .no-material-selected {
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        color: #909399;
        
        i {
          font-size: 60px;
          margin-bottom: 20px;
        }
        
        p {
          font-size: 16px;
        }
      }
    }
  }
}
</style>
