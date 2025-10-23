<template>
  <div class="not-found-page">
    <div class="not-found-container">
      <div class="error-code">404</div>
      <h1>页面不存在</h1>
      <p>抱歉，您访问的页面不存在或已被删除</p>
      <div class="actions">
        <el-button type="primary" @click="$router.push('/')">返回首页</el-button>
        <el-button @click="$router.go(-1)">返回上一页</el-button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'NotFound'
}
</script>

<style lang="scss" scoped>
.not-found-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 120px);
  background-color: #f5f7fa;
}

.not-found-container {
  text-align: center;
  padding: 40px;
  
  .error-code {
    font-size: 120px;
    font-weight: bold;
    color: #409EFF;
    line-height: 1;
    margin-bottom: 20px;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
  }
  
  h1 {
    font-size: 32px;
    font-weight: 600;
    margin-bottom: 15px;
    color: #303133;
  }
  
  p {
    color: #606266;
    font-size: 16px;
    margin-bottom: 30px;
  }
  
  .actions {
    display: flex;
    justify-content: center;
    gap: 15px;
  }
}
</style>
