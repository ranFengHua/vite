<template>
  <div class="chart">
    <main>
      <header>
        <img src="./images/wb2.png" alt="" />
        <span>医疗器械全流程追溯体系驾驶舱</span>
      </header>
      <el-row :gutter="24" class="main">
        <el-col :span="7" class="left">
          <div class="common">
            <div class="common-title">统计分析</div>
            <section class="common-bg" :base-data="biBaseData"></section>
          </div>
          <div class="common">
            <div class="common-title">器械耗材分类占比</div>
            <section class="common-bg"></section>
          </div>
          <div class="common">
            <div class="common-title">配送/交易金额分析</div>
            <section class="common-bg"></section>
          </div>
        </el-col>
        <el-col :span="10" class="center">
          <section class="main-height-top" :base-data="biBaseData"></section>
          <div class="common">
            <div class="wb3">重点采购产品及终端覆盖情况</div>
            <section class="common-bg main-height-bottom background-transparent"></section>
          </div>
        </el-col>
        <el-col :span="7" class="right">
          <div class="common">
            <div class="common-title">不良事件趋势图</div>
            <section class="common-bg background-reverse"></section>
          </div>
          <div class="common">
            <div class="common-title">经营企业资质分类分析</div>
            <section class="common-bg background-reverse"></section>
          </div>
          <div class="common">
            <div class="common-title">资质失效预警</div>
            <section class="common-bg background-reverse"></section>
          </div>
        </el-col>
      </el-row>
    </main>
    <div class="bg"></div>
  </div>
</template>
<script setup></script>
<style lang="scss" scoped>
.mt-24 {
  margin-top: 24px;
}

.main-height-top {
  height: calc(((100vh - 100px - 32px - 24px) * 2 / 3) - 22px - 11px) !important;
}

.main-height-bottom {
  height: calc(((100vh - 100px - 32px - 24px) / 3) - 22px) !important;
}

.background-transparent {
  background: rgb(68 149 255 / 8%) !important;
}

.background-reverse {
  background: linear-gradient(
    270deg,
    rgb(68 149 255 / 26%) 0%,
    rgb(34 74 143 / 0%) 100%
  ) !important;
}

.chart {
  position: relative;
  width: 100%;
  max-height: 100%;
  height: 100%;
  background: black;
  padding: 0 32px;
  font-family: 'PingFang SC-Regular', 'PingFang SC';
  font-weight: 400;
  color: #fff;

  .common {
    margin-top: 24px;

    .wb3 {
      position: relative;
      z-index: 2;
      padding: 0 0 0 58px;
      width: 100%;
      height: 44px;
      background: url('./images/wb3.png') no-repeat;
      background-size: cover;
      display: flex;
      align-items: center;
      font-size: 18px;
      font-family: hei;
      font-weight: 500;
      color: #fff;
      line-height: 0px;
      text-shadow:
        0 1px 1px #60ae8f,
        0 3px 6px rgb(0 170 255 / 50%);
      background-clip: text;
    }

    .common-title {
      position: relative;
      z-index: 2;
      padding: 0 0 0 58px;
      width: 100%;
      height: 44px;
      background: url('./images/wb.png') no-repeat;
      background-size: cover;
      display: flex;
      align-items: center;
      font-size: 18px;
      font-family: hei;
      font-weight: 500;
      color: #fff;
      line-height: 0px;
      text-shadow:
        0 1px 1px #60ae8f,
        0 3px 6px rgb(0 170 255 / 50%);
      background-clip: text;
    }

    .common-bg {
      height: calc(((100vh - 100px - 32px - 4px) / 3) - 22px);
      overflow: scroll;
      position: relative;
      z-index: 1;
      margin-top: -22px;
      padding-top: 22px;
      background: linear-gradient(90deg, rgb(68 149 255 / 26%) 0%, rgb(34 74 143 / 0%) 100%);
    }

    .common-bg::after {
      content: '';
      display: block;
      position: absolute;
      bottom: 0;
      background: url('./images/wb4.png') no-repeat;
      background-size: cover;
      height: 8px;
      width: 100%;
    }

    .common-bg::-webkit-scrollbar {
      width: 0;
      height: 0;
    }
  }

  main {
    position: relative;
    z-index: 2;
    width: 100%;
    min-height: 100%;

    header {
      width: 100%;
      height: 100px;
      text-align: center;
      line-height: 50px;
      font-size: 20px;
      font-weight: bold;
      display: flex;
      justify-content: center;
      position: relative;

      > img {
        display: inline-block;
        width: 100%;
        height: 100px;
        position: absolute;
      }

      > span {
        display: inline-block;
        position: absolute;
        z-index: 2;
        top: 40px;
        font-size: 34px;
        font-family: hei;
        font-weight: 400;
        color: #fff;
        line-height: 0px;
        text-shadow:
          0 1px 1px #c3e7fc,
          0 3px 6px rgb(0 170 255 / 50%);
        background-clip: text;
      }
    }

    .main {
      display: flex;

      .left {
        margin-top: -60px;
      }

      .center {
        margin-top: 40px;
      }

      .right {
        margin-top: -60px;
      }
    }
  }

  .bg {
    position: absolute;
    display: block;
    top: 0;
    left: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    background: url('./images/background.png') no-repeat;
    background-size: 100% 100%;
    z-index: 1;
  }
}
</style>
