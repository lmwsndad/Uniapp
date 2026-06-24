<template>
	<view>
		123
		<button @click="sendmsg()">点击传输数据</button>
	</view>
</template>

<script>
	export default {
		name:"index-btn",
		data() {
			return {
				msg:"hello world"
			};
		},
		methods:{
			sendmsg(){
				this.$emit('newclick',this.msg)
			}
		}
	}
</script>

<style>

</style>