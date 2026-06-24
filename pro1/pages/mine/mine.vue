<template>
	<view>
		<view class="back">
			<image src="/static/img/7f380daf65c4558f01235c6be59904a4.png" mode="">
				<view class="picturetext">
					<image src="/static/img/aa1d78ff2af5a7e1982c7fdaee3b60cc.png" mode="" class="headPicture"></image>
					<view class="title" @click="login()">登录/注册</view>
				</view>
				<view class="vipscore" v-if="status==1">
					<view class="iconfont icon-huiyuan1 v1">
						<text>会员积分 0.00</text>
					</view>
				</view>
			</image>
		</view>
		<view class="order" v-if="status==1">
			<view class="order1">
				<view class="o1">我的订单</view>
				<view class="o2">全部订单</view>
			</view>
			<view class="order2">
				<view class="h1">
					<image src="/static/img/黑点.png" mode=""></image>
					<view class="">待付款</view>
				</view>
				<view class="h1">
					<image src="/static/img/黑点.png" mode=""></image>
					<view class="">待付款</view>
				</view>
				<view class="h1">
					<image src="/static/img/黑点.png" mode=""></image>
					<view class="">待付款</view>
				</view>
				<view class="h1">
					<image src="/static/img/黑点.png" mode=""></image>
					<view class="">待付款</view>
				</view>
			</view>
		</view>
		<view class="content">
			<view class="iconfont icon-huiyuan s1">
				<text class="t1">小米会员</text>
			</view>
			<view class="iconfont icon-huiyuan1 s2">
				<text class="t1">会员中心</text>
			</view>
			<view class="iconfont icon-fuwu s3">
				<text class="t1">服务中心</text>
			</view>
			<view class="iconfont icon-jujia s4">
				<text class="t1">小米之家</text>
			</view>
			<view class="iconfont icon-more-br s5">
				<text class="t1">更多功能</text>
			</view>
		</view>
		<view class="shadow"></view>
		<view class="logout" @click="changeStatus()" v-if="status==1">退出登录</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				status:1,
			}
		},
		methods: {
			changeStatus(){
				uni.showModal({
				  title: '提示',
				  content: `确定要退出登录吗？`,
				  success: (res) => {
				    if (res.confirm) {
				      // 3. 用户确认后退出登录
				      uni.showToast({ title: '退出成功' });
					  this.status=0
				    }
				  }
				});
				this.status=1
			},
			login(){
				this.status=1
			}
		}
	}
</script>

<style scoped>
	.order1{
		display: flex;
		justify-content: space-between;
		margin: 20rpx 25rpx 0 25rpx;
	}
	.order2 {
		display: flex;
		justify-content: space-around;
		text-align: center;
	}
	.o1{
		font-size: 35rpx;
		font-weight: bold;
	}
	.o2{
		font-size: 35rpx;
	}
	.vipscore{
		height: 80rpx;
		/* 绝对定位 */
		position: absolute;
		/* 垂直居中 */
		top: 75%;
		/* 水平居中 */
		left: 70%;
		/* 调整回中心点 */
		transform: translate(-0%, -50%);
		display: flex;
		/* 水平居中 */
		align-items: center;
		background-color: rgb(255, 212, 63);
		border-radius: 30rpx 0 0 30rpx;
		
	}
	.vipscore>view{
		color: rgb(207, 76, 0);
	}
	.h1>image {
		width: 70rpx;
		height: 70rpx;
	}

	.h1>text {
		text-align: center;
	}

	.back {
		position: relative;
		width: 100%;
		height: 360rpx;
	}

	.back>image {
		width: 100%;
		height: 100%;
	}
	.picturetext {
		/* 绝对定位 */
		position: absolute;
		/* 垂直居中 */
		top: 75%;
		/* 水平居中 */
		left: 30%;
		/* 调整回中心点 */
		transform: translate(-50%, -50%);
		display: flex;
		/* 水平居中 */
		align-items: center;
	}

	.title {
		/* line-height: 175rpx; */
		margin-left: 20rpx;
		color: rgb(238, 222, 243);
		font-size: 40rpx;
	}

	.headPicture {
		width: 150rpx;
		height: 150rpx;
		border-radius: 50%;
	}

	.content>view {
		font-size: 45rpx;
		margin: 20rpx 0 30rpx 25rpx;
	}

	.s1 {
		color: rgb(253, 191, 46);
	}

	.s2 {
		color: rgb(252, 190, 45);
	}

	.s3 {
		color: rgb(250, 109, 95);
	}

	.s4 {
		color: rgb(254, 154, 91);
	}

	.s5 {
		color: rgb(158, 212, 90);
	}

	.t1 {
		color: black;
		margin-left: 25rpx;
	}
	.shadow{
		width: 100%;
		height: 20rpx;
		background-color: rgb(245, 245, 245);
	}
	.logout{
		text-align: center;
		font-size: 50rpx;
		margin-top: 20rpx;
	}
</style>