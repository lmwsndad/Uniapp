<template >
	<view>
		<!-- <view class="navs">
			<view class="navs1" v-for="item,index in navsData" :key="index">
				<image :src="item.src" mode=""></image>
				<view class="">{{item.text}}</view>
			</view>
		</view> -->
		<swiper class="swiper">
			<swiper-item v-for="itemNav,index in navsData" :key="index" class="swiperItem">
				<view class="item" v-for="item,j in itemNav" :key="j">
					<view class="itemImg">
						<image :src="item.src" mode="" class="img"></image>
					</view>
					<view class="itemTitle">
						{{item.text}}
					</view>
				</view>
			</swiper-item>
		</swiper>
		
	</view>
</template>

<script>
	export default {
		name:"index-navs",
		data() {
			return {
				
			};
		},
		props:['navsData']
	}
</script>

<style>
	.swiper{
		width: 100%;
		height: 320rpx;
		margin-top: 20rpx;
	}
	.swiperItem{
		display: flex;
		flex-wrap: wrap;
	}
	.item{
		width: 25%;
		text-align: center;
	}
	.img{
		width: 88rpx;
		height: 88rpx;
	}
</style>