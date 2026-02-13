var recommendationApp= angular.module('recommendationApp',[])

recommendationApp.controller('recommendationController',function($scope,$http){
	$scope.recommendationObject = [{value:false,page:"PDP",name:"pdp",container:[{containerName:"topSellers",containerValue:true,containerDisplay:"Top Sellers"}, 
																				{containerName:"buyTogether",containerValue:false,containerDisplay:"Buy Together"},
																				{containerName:"menSellers",containerValue:false,containerDisplay:"Men Sellers"},
																				{containerName:"women Sellers",containerValue:false,containerDisplay:"women Sellers"}]},
						{value:false,page:"PLP",name:"plp"},
						{value:true,page:"Search",name:"search"},
						{value:false,page:"home",name:"Home"}];
	console.log($scope.recommendationObject);
	
	$scope.newPages=[];
	
	$scope.checkObjectValue=function(){
		console.log($scope.recommendationObject);
	}
	
	$scope.addPage=function(){
		alert("page added");
	}
});

