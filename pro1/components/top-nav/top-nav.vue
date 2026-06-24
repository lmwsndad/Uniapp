<template>
	<view class="top-nav">
		<view class="iconfont icon-xinxi s1"></view>
		<input type="" class="search1"  placeholder="请输入搜索内容" @click="goSearch"/>
		<view class="iconfont icon-saoyisao s1"></view>
	</view>
</template>

<script>
	export default {
		name:"top-nav",
		data() {
			return {
				
			};
		},
		methods:{
			goSearch(){
				uni.navigateTo({
					url:"/pages/search/search"
				})
			}
		}
	}
</script>

<style scoped>
	.top-nav{
		display: flex;
		height: 88rpx;
		line-height: 88rpx;
		justify-content: space-between;
		padding: 0 20rpx;
		align-items: center;
	}
	.search1{
		flex-grow: 1;
		height: 60rpx;
		padding-left: 20rpx;
		margin: 20rpx;
		color: #bababa;
		background-color: rgba(247, 249, 249, 1);
		border-radius: 30px;
		font-size: 28rpx;
	}
	.s1{
		font-size: 40rpx;
	}
</style>