<template>
  <div class="login-page">
    <div class="login-container">
      <div class="login-header">
        <h2>欢迎登录</h2>
        <p>登录您的账号，开始学习之旅</p>
      </div>
      
      <el-form ref="loginForm" :model="loginForm" :rules="loginRules" label-width="0px">
        <el-form-item prop="username">
          <el-input 
            v-model="loginForm.username" 
            prefix-icon="el-icon-user" 
            placeholder="用户名/邮箱">
          </el-input>
        </el-form-item>
        
        <el-form-item prop="password">
          <el-input 
            v-model="loginForm.password" 
            prefix-icon="el-icon-lock" 
            placeholder="密码" 
            show-password>
          </el-input>
        </el-form-item>
        
        <div class="remember-forgot">
          <el-checkbox v-model="loginForm.remember">记住我</el-checkbox>
          <el-button type="text">忘记密码？</el-button>
        </div>
        
        <el-form-item>
          <el-button type="primary" :loading="loading" @click="handleLogin" class="login-button">登录</el-button>
        </el-form-item>
      </el-form>
      
      <div class="login-options">
        <p>还没有账号？ <el-button type="text">立即注册</el-button></p>
        <div class="social-login">
          <p>其他登录方式</p>
          <div class="social-icons">
            <i class="el-icon-s-platform"></i>
            <i class="el-icon-s-custom"></i>
            <i class="el-icon-s-goods"></i>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      loading: false,
      loginForm: {
        username: '',
        password: '',
        remember: false
      },
      loginRules: {
        username: [
          { required: true, message: '请输入用户名', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          { min: 6, message: '密码长度不能小于6位', trigger: 'blur' }
        ]
      }
    }
  },
  methods: {
    handleLogin() {
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          this.loading = true
          
          // 模拟登录请求
          setTimeout(() => {
            this.loading = false
            
            // 模拟用户数据
            const userData = {
              id: '1',
              name: '张三',
              avatar: '',
              email: 'zhangsan@example.com'
            }
            
            this.$store.commit('setUser', userData)
            this.$message.success('登录成功')
            
            // 跳转到之前的页面或首页
            const redirect = this.$route.query.redirect || '/'
            this.$router.push(redirect)
          }, 1000)
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 120px);
  background-color: #f5f7fa;
}

.login-container {
  width: 400px;
  padding: 30px;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  
  @media (max-width: 480px) {
    width: 90%;
    padding: 20px;
  }
}

.login-header {
  text-align: center;
  margin-bottom: 30px;
  
  h2 {
    font-size: 24px;
    font-weight: 600;
    margin-bottom: 10px;
    color: #303133;
  }
  
  p {
    color: #909399;
  }
}

.remember-forgot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.login-button {
  width: 100%;
}

.login-options {
  margin-top: 20px;
  text-align: center;
  
  p {
    color: #606266;
    margin-bottom: 15px;
  }
  
  .social-login {
    margin-top: 20px;
    
    p {
      color: #909399;
      font-size: 14px;
      margin-bottom: 10px;
    }
    
    .social-icons {
      display: flex;
      justify-content: center;
      
      i {
        font-size: 24px;
        color: #909399;
        margin: 0 10px;
        cursor: pointer;
        transition: all 0.3s;
        
        &:hover {
          color: #409EFF;
        }
      }
    }
  }
}
</style>
