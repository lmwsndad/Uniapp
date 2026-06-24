<template>
	<view class="appcategory">
		<top-nav></top-nav>
		<view class="category">
			<scroll-view scroll-y="true" class="category-left">
				<view class="lefttext" v-for="item,index in appCategory" :key="item.id"
				@click="changeActiveStyle(index)" :class="currentIndex==index?'active':''">{{item.name}}</view>
			</scroll-view>
			<scroll-view scroll-y="true" class="category-right">
				<view class="rigthitem" v-for="item,index in appCategory" :key="item.id" @click="changeIndex(index)">
					<view class="rightcontent" v-for="item1,index in item.app_category_items" :key="item1.id">
						<image :src="item1.cover" mode=""></image>
						<view class="">{{item1.name}}</view>
					</view>
					<view class="shadow"></view>
				</view>
			</scroll-view>
		</view>
	</view>
</template>

<script>
	import{
		getAppCategory
	} from '@/apis/index.js'
	export default {
		data() {
			return {
				appCategory:[],//初始化
				currentIndex:0
			}
		},
		methods: {
			//请求数据的函数
			async getAppCategoryFun(){
				let res = await getAppCategory()
				this.appCategory=res.data
				console.log(res.data)
			},
			changeActiveStyle(index){
				this.currentIndex=index
				console.log(this.currentIndex);
			},
			changeIndex(index){
				
			}
		},
		mounted() {
			this.getAppCategoryFun()
		}
	}
</script>

<style scoped>
	.appcategory{
		height: 100vh;
		display: flex;
		flex-direction: column;
	}
	.category{
		display: flex;
	}
	.category-left{
		width: 25%;
		height: 93vh;
		text-align: center;
		
	}
	.lefttext{
		margin: 60rpx 0;
	}
	.category-right{
		width: 75%;
		height: 93vh;
	}
	.rigthitem{
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
	}
	.rightcontent{
		width: 30%;
		text-align: center;
		margin-bottom: 20rpx;
	}
	.rightcontent>image{
		width: 80%;
		height: 130rpx;
		/* padding-bottom: 0; */
	}
	.shadow{
		width: 100%;
		height: 10rpx;
		margin: 30rpx 0;
		background-color: rgb(226, 226, 226);
	}
	.active{
		color: #f60;
		font-weight: bold;
	}
</style>
