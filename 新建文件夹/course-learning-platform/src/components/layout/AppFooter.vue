<template>
  <div class="app-footer">
    <div class="footer-container">
      <div class="footer-links">
        <div class="link-group">
          <h4>关于我们</h4>
          <ul>
            <li><a href="#">平台介绍</a></li>
            <li><a href="#">联系我们</a></li>
            <li><a href="#">加入我们</a></li>
          </ul>
        </div>
        <div class="link-group">
          <h4>帮助中心</h4>
          <ul>
            <li><a href="#">常见问题</a></li>
            <li><a href="#">学习指南</a></li>
            <li><a href="#">意见反馈</a></li>
          </ul>
        </div>
        <div class="link-group">
          <h4>学习资源</h4>
          <ul>
            <li><a href="#">课程分类</a></li>
            <li><a href="#">讲师招募</a></li>
            <li><a href="#">学习路径</a></li>
          </ul>
        </div>
      </div>
      <div class="copyright">
        <p>© {{ new Date().getFullYear() }} 选课学习平台 版权所有</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AppFooter'
}
</script>

<style lang="scss" scoped>
.app-footer {
  background-color: #f7f7f7;
  padding: 20px 0;
  border-top: 1px solid #eee;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.footer-links {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
}

.link-group {
  flex: 1;
  margin-right: 20px;
  
  h4 {
    font-size: 16px;
    margin-bottom: 15px;
    color: #333;
  }
  
  ul {
    list-style: none;
    padding: 0;
    
    li {
      margin-bottom: 8px;
      
      a {
        color: #666;
        text-decoration: none;
        font-size: 14px;
        
        &:hover {
          color: #409EFF;
        }
      }
    }
  }
}

.copyright {
  text-align: center;
  color: #999;
  font-size: 14px;
  padding-top: 15px;
  border-top: 1px solid #eee;
}
</style>
