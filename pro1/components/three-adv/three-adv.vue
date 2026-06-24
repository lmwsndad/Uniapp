<template>
	<view class="content">
		<view class="left">
			<image :src="threeAdv[0].src" mode=""></image>
		</view>
		<view class="right">
			<image :src="threeAdv[1].src" mode=""></image>
			<image :src="threeAdv[2].src" mode=""></image>
		</view>
	</view>
</template>

<script>
	export default {
		name:"three-adv",
		data() {
			return {
				
			};
		},
		props:['threeAdv']
	}
</script>

<style scoped>
	.content{
		display: flex;
	}
	.left{
		width: 50%;
		margin-right: 10rpx;
	}
	.left>image{
		width: 100%;
		height: 500rpx;
	}
	.right{
		width: 50%;
		margin-left: 10rpx;
	}
	.right>image{
		width: 100%;
		height: 250rpx;
	}
</style>