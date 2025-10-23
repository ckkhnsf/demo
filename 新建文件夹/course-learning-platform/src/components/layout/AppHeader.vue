<template>
  <div class="app-header">
    <div class="header-container">
      <div class="logo">
        <router-link to="/">
          <img src="@/assets/logo.png" alt="Logo" v-if="false">
          <span class="logo-text">选课学习平台</span>
        </router-link>
      </div>
      
      <div class="nav-menu">
        <el-menu mode="horizontal" :router="true" :default-active="activeIndex" background-color="#fff" text-color="#333" active-text-color="#409EFF">
          <el-menu-item index="/">首页</el-menu-item>
          <el-menu-item index="/my-courses">我的课程</el-menu-item>
        </el-menu>
      </div>
      
      <div class="user-info">
        <template v-if="isLoggedIn">
          <el-dropdown trigger="click">
            <span class="el-dropdown-link">
              {{ user.name }}<i class="el-icon-arrow-down el-icon--right"></i>
            </span>
            <el-dropdown-menu slot="dropdown">
              <el-dropdown-item>个人中心</el-dropdown-item>
              <el-dropdown-item>学习记录</el-dropdown-item>
              <el-dropdown-item divided @click.native="logout">退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </el-dropdown>
        </template>
        <template v-else>
          <el-button type="text" @click="$router.push('/login')">登录</el-button>
          <el-button type="primary" size="small">注册</el-button>
        </template>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapState } from 'vuex'

export default {
  name: 'AppHeader',
  data() {
    return {
      activeIndex: '/'
    }
  },
  computed: {
    ...mapGetters(['isLoggedIn']),
    ...mapState(['user'])
  },
  methods: {
    logout() {
      this.$store.commit('setUser', null)
      this.$message.success('退出登录成功')
      this.$router.push('/login')
    }
  },
  created() {
    this.activeIndex = this.$route.path
  },
  watch: {
    $route(to) {
      this.activeIndex = to.path
    }
  }
}
</script>

<style lang="scss" scoped>
.app-header {
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  background-color: #fff;
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 60px;
  padding: 0 20px;
}

.logo {
  a {
    display: flex;
    align-items: center;
    text-decoration: none;
    color: #333;
  }
  
  img {
    height: 40px;
    margin-right: 10px;
  }
  
  .logo-text {
    font-size: 20px;
    font-weight: bold;
    color: #409EFF;
  }
}

.nav-menu {
  flex: 1;
  margin-left: 40px;
  
  .el-menu {
    border-bottom: none;
  }
}

.user-info {
  display: flex;
  align-items: center;
  
  .el-dropdown-link {
    cursor: pointer;
    color: #409EFF;
    display: flex;
    align-items: center;
  }
  
  .el-button {
    margin-left: 10px;
  }
}
</style>
