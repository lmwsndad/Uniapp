<template>
	<view>
		<view class="title">
			{{oneAdv.title}}
		</view>
		<view class="img">
			<image :src="oneAdv.cover" mode=""></image>
		</view>
	</view>
</template>

<script>
	export default {
		name:"one-adv",
		data() {
			return {
				
			};
		},
		props:['oneAdv']
	}
</script>

<style>
	.title{
		font-size: 36rpx;
		font-weight: bold;
		margin-bottom: 10rpx;
	}
	.img>image{
		width: 100%;
	}
</style>