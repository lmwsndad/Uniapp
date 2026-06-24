<template>
	<view>
		<swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000" :circular="true">
			<swiper-item v-for="item,index in swiperData" :key="index" class="swiperitem">
				<view class="swiper-item">
					<img :src="item.src" alt=""  class="swiperimg"/>
				</view>
			</swiper-item>
		</swiper>
	</view>
</template>

<script>
	export default {
		name:"index-swiper",
		data() {
			return {
				
			};
		},
		props:['swiperData']
	}
</script>

<style scoped>
	.swiperitem{
		width: 100%;
		height: 320rpx;
	}
	.swiperimg{
		width: 100%;
		height: 320rpx;
	}
</style>