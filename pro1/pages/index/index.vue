<template>
	<view class="index">
		<!-- 顶部导航 -->
		<top-nav></top-nav>
		<!-- 导航栏 -->
		<scroll-view scroll-x="true" :scroll-left="scrollLeft">
			<view class="navlist">
				<view class="navitem" v-for="Item,index in navlist" :key="Item.id" 
				@click="changeActiveStyle(index)" :class="currentIndex==index?'active':''">{{Item.name}}</view>
			</view>
		</scroll-view>
		<!-- 主体 -->
		<swiper class="swiper" :current="currentIndex" @change="changeCurrent">
			<swiper-item v-for="swiperContent,index in navlist" :key="index">
				<scroll-view scroll-y="true" style="height: 1100rpx;">
					<template v-if="index==0">
						<!-- 轮播图 -->
						<index-swiper :swiperData='swiperData'></index-swiper>
						<!-- 金刚区 -->
						<index-navs :navsData='navsData'></index-navs>
						<!-- 三张图 -->
						<three-adv :threeAdv='threeAdv'></three-adv>
						<!-- 一张图 -->
						<one-adv :oneAdv='oneAdv'></one-adv>
						<!-- 列表 -->
						<list :list='list'></list>
					</template>
				</scroll-view>
			</swiper-item>
		</swiper>
	</view>
</template>

<script>
	//请求数据1.1、导入请求函数
	import {
		getHome
	} from '../../apis/index.js'
	export default {
		data() {
			return {
				currentIndex:0,
				scrollLeft:0,
				navlist: [],
				swiperData:{},//初始化轮播图数据
				navsData:{},//初始化金刚区数据
				threeAdv:{},
				oneAdv:{},
				list:{},
			}
		},
		//请求数据1.2
		mounted() {
			//请求数据1.4、调用请求函数
			this.getHomeFun()
		},
		methods: {
			//请求数据1.3、写首页请求函数
			async getHomeFun(){
				let res = await getHome()
				this.swiperData=res.data.data[0].data
				// this.navsData=res.data.data[1].data
				let obj = res.data.data[1].data//拿到金刚区数据，他是一个对象
				let objArr = Object.values(obj)//将对象转化为数组
				let newArr = []
				objArr.forEach((item,index)=>{
					let page = Math.floor(index/8)
					if(!newArr[page]){
						newArr[page]=[]
					}
					newArr[page].push(item)
				})
				this.navsData = newArr
				console.log(newArr,'12345');
				this.navlist=res.data.category
				this.threeAdv=res.data.data[2].data
				this.oneAdv=res.data.data[3].data
				this.list=res.data.data[4].data
				console.log(res.data,'11111')
				// console.log(res.data.category,'1111111')
			},
			getmsg(value) {
				console.log("这是子传父", value)
			},
			changeActiveStyle(index){
				this.currentIndex=index
				this.setscrollerLeft()
			},
			setscrollerLeft(){
				const query = uni.createSelectorQuery().in(this);
				query
				  .selectAll(".navitem")
				  .boundingClientRect((data) => {
				    console.log("得到布局位置信息" + data.left);
					this.scrollLeft=data[this.currentIndex].left-40//将当前导航左侧的距离赋值给scrollLeft
				  })
				  .exec();
			},
			changeCurrent(e){
				this.setscrollerLeft()
				this.currentIndex=e.detail.current
			}
		}
	}
</script>

<style>
	.navlist{
		height: 88rpx;
		line-height: 88rpx;
		display: flex;
		padding: 0 20rpx;
	}
	.navitem{
		flex-shrink: 0;
		margin: 0 20rpx;
		font-size: 32rpx;
	}
	.active{
		color: #f60;
		border-bottom: 2px solid #f60;
	}
	.swiper{
		flex-grow: 1;
	}
	.index{
		height: 100vh;
		display: flex;
		flex-direction: column;
	}
</style>