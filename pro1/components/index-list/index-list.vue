<template>
	<view>
		<view class="" v-for="item,index in list" :key="index">
			{{item.name}}
		</view>
	</view>
</template>

<script>
	export default {
		name:"index-list",
		data() {
			return {
				
			};
		},
		props:['list']
	}
</script>

<style>

</style>