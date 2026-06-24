<template>
	<view class="cart">
		<!-- 顶部 -->
		<view class="cartTop">
			<view class=""></view>
			<view class="topTitle">
				购物车
			</view>
			<view class="topEdit" @click="changeEdit()">
				{{isEdit?'编辑':'完成'}}
			</view>
		</view>
		<!-- 主体 -->
		<view class="cartMain">
			<!-- 没有数据的时候购物车主体 -->
			<view class="carNoData" v-if="carList.length==0">
				<text class="t1">你的购物车为空</text>
				<text class="t2">去逛逛</text>
			</view>
			<!-- 有数据的时候购物车主体 -->
			<view class="carList" v-if="carList.length!==0">
				<view class="carItem" v-for="carItem,index  in carList" :key="index">
					<view class="itemleft">
							<radio value="single" color="#f60" :checked="carItem.checked" @click="changeCheck(carItem.id)"/>
					</view>
					<view class="itemCenter">
						<image :src="carItem.cover" mode=""></image>
					</view>
					<view class="itemRight">
						<view class="rightTitle">
							{{carItem.title}}
						</view>
						<view class="rightTag">
							{{carItem.skusText?carItem.skusText:''}}
						</view>
						<view class="rightBottom">
							<view class="itemPrice">
								￥{{carItem.pprice}}
							</view>
							<!-- 计算器 -->
							<uni-number-box :min="carItem.minnum" :max="carItem.maxnum" v-model="carItem.num" />
						</view>
					</view>
				</view>
			</view>
		</view>
		<!-- 底部 -->
		<view class="cartFooter">
			<view class="allCheck" v-if="carList.length!=0">
				<radio value="r1" :checked="isAllCheck" color="#f60" @click="changeAllCheck()"/>
			</view>
			<view class="allCheck" v-if="carList.length==0"></view>
			<view class="footerAmount">
				<view class="" v-if="isEdit">
					合计:<text class="price">{{allPrice}}</text>
				</view>
				<view class="save" v-if="!isEdit">
					移入收藏夹
				</view>
			</view>
			<view class="footerAccount" :class="isEdit?'':'footerAccountActivite'" v-if="isEdit">
				结算
			</view>
			<view class="footerAccount" :class="isEdit?'':'footerAccountActivite'" v-if="!isEdit" @click="delFun()">
				删除
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				isEdit: "false",
				isAllCheckNew:false,
				carList: [{
						"checked": false,
						"id": 11,
						"title": "小米-商品4单规格",
						"cover": "https://tangzhe123-com.oss-cn-shenzhen.aliyuncs.com/public/765a18a017acf0b5c012ce765696be6f.png",
						"pprice": 30,
						"num": 1,
						"minnum": 1,
						"maxnum": 200,
						"skus_type": 0,
					},
					{
						"checked": true,
						"id": 12,
						"title": "小米-百支酒店风抱枕套",
						"cover": "https://tangzhe123-com.oss-cn-shenzhen.aliyuncs.com/public/5984928facd569ef906becba3469810b.png",
						"pprice": "5.00",
						"num": 1,
						"minnum": 1,
						"maxnum": 5,
						"skus_type": 1,
						"skusText": "黄色,标配"
					}
				]
			}
		},
		methods: {
			changeEdit() {
				this.isEdit = !this.isEdit
			},
			changeCheck(id){
				//拿到carList中的每一条数据，将拿到的数据id和传入的id进行比对
				this.carList.forEach((item)=>{
					if(item.id==id){
						item.checked=!item.checked
					}
				})
			},
			changeAllCheck(){
				this.carList.forEach((item)=>{
					item.checked = !this.isAllCheckNew
				})
			},
			// delFun(){
			// 	this.carList =this.carList.filter((item)=>{
			// 		return !item.checked
			// 	})
			// 	this.isEdit=!this.isEdit
			// }
			delFun() {
			  // 1. 检查是否有选中项
			  const checkedItems = this.carList.filter(item => item.checked);
			  if (checkedItems.length === 0) {
			    uni.showToast({
			      title: '请至少选择一项！',
			      icon: 'none'
			    });
			    return;
			  }
			 
			  // 2. 弹出确认对话框
			  uni.showModal({
			    title: '提示',
			    content: `确定要删除 ${checkedItems.length} 项吗？`,
			    success: (res) => {
			      if (res.confirm) {
			        // 3. 用户确认后删除
			        this.carList = this.carList.filter(item => !item.checked);
			        uni.showToast({ title: '删除成功' });
			      }
			    }
			  });
			  this.isEdit =! this.isEdit
			}
		},
		computed: {
			isAllCheck:{
				get(){
					// let num = 0
					// this.carList.forEach((item)=>{
					// 	if(item.checked){
					// 		num = num +1
					// 	}
					// })
					// return num===this.carList.length
					let flag = true
					this.carList.forEach((item)=>{
						if(!item.checked){
							flag = false
						}
					})
					return flag
				},
				set(){
					
				}
			},
			allPrice:{
				get() {
					let sum=0
					this.carList.forEach((item)=>{
						if(item.checked){
							sum = sum + item.num*item.pprice
						}
					})
					return sum
				}
			}
		},
		watch:{
			isAllCheck:{
				immediate:true,
				handler(){
					this.isAllCheckNew = this.isAllCheck
				}
			}
		}
	}
</script>

<style scoped>
	.cart {
		height: 100vh;
		display: flex;
		flex-direction: column;
	}

	.cartTop {
		display: flex;
		justify-content: space-between;
		height: 88rpx;
		padding: 0 20rpx;
		/* 垂直居中 */
		line-height: 88rpx;
	}

	.topTitle {
		font-size: 34rpx;
		font-weight: bold;
	}

	.topEdit {
		font-size: 32rpx;
		color: #333;
	}

	.cartMain {
		flex-grow: 1;
		/* background-color: aqua; */
	}

	.carNoData {
		width: 100%;
		height: 300rpx;
		line-height: 300rpx;
		text-align: center;
		align-items: center;
	}
	
	
	.carNoData>.t1 {
		color: #7e7e7e;
		font-size: 28rpx;
	}

	.carNoData>.t2 {
		font-size: 32rpx;
		/* 添加下划线 */
		text-decoration: underline;
		/* 添加边框 */
		border: 1px solid #7e7e7e;
		padding: 10rpx 20rpx;
		margin-left: 20rpx;
	}

	.carItem{
		padding: 30rpx 10rpx;
		border-bottom: 1px solid #dadada;
		display: flex;
		align-items: center;
	}
	.itemleft{
		
	}
	.itemCenter{
		width: 160rpx;
		height: 160rpx;
		padding: 10rpx;
		border: 1px solid #dadada;
		margin: 0 20rpx;
	}
	.itemCenter>image{
		width: 100%;
		height: 100%;
	}
	.itemRight{
		flex-grow: 1; 
		height:180rpx;
		padding: 0 10rpx; 
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}
	.rightTitle{
		font-size: 32rpx;
	}
	.rightTag{
		/* margin: 20rpx 0; */
		font-size: 28rpx;
		color: #dadada;
	}
	.rightBottom{
		display: flex;
		justify-content: space-between;
	}
	.rightBottom>.itemPrice{
		color: #f60;
		font-size: 35rpx;
		font-weight: bold;
	}
	.cartFooter {
		height: 120rpx;
		align-items: center;
		display: flex;

	}

	.allCheck {
		width: 20%;
		text-align: center;
	}

	.footerAmount {
		width: 40%;
		text-align: center;
	}

	.save {
		height: 120rpx;
		line-height: 120rpx;
		background-color: #f60;
		color: #fff;
	}

	.price {
		color: #f60;
		font-weight: bold;
	}

	.footerAccount {
		width: 40%;
		height: 120rpx;
		line-height: 120rpx;
		background-color: #ff5500;
		text-align: center;
		color: aliceblue;
		font-size: 32rpx;
	}

	.footerAccountActivite {
		background-color: #DC3544;
	}
</style>