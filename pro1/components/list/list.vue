<template>
	<view class="content">
			<view class="List" v-for="item,index in list" :key="index">
				<image :src="item.cover" mode=""></image>
				<view class="textlist">
					<view class="title">{{item.title}}</view>
					<view class="desc">{{item.desc}}</view>
					<view class="price">
						<text class="pprice">￥{{item.pprice}}</text>
						<text class="oprice">￥{{item.oprice}}</text>
					</view>
				</view>
			</view>
	</view>
</template>

<script>
	export default {
		name:"list",
		data() {
			return {
				
			};
		},
		props:['list']
	}
</script>

<style>
	.content{
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		padding: 0 10rpx;
	}
	.List{
		width: 49.3%;
		margin-bottom: 20rpx;
		/* flex-direction: column; */
	}
	.List>image{
		width: 100%;
	}
	.textlist{
		display: flex;
		flex-direction: column;
		height: 200rpx;
	}
	.title{
		font-size: 36rpx;
		font-weight: bold;	
		
	}
	.desc{
		font-size: 26rpx;
		font-weight: 500;
		flex-grow: 1;
	}
	.pprice{
		color: #f60;
		font-weight: 600;
		margin-right: 20rpx;
	}
	.oprice{
		color: darkgray;
		font-size: 28rpx;
		text-decoration: line-through;
	}
</style>