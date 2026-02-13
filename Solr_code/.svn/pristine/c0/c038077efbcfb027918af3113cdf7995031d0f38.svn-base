var forgotPasswordApp = angular.module('forgotPasswordApp',[])

forgotPasswordApp.controller('forgotPasswordController',function($scope,$http){

	$scope.forgotPassword=function(checkValidForm){
		if(checkValidForm){
			forgotPasswordValues =$scope.user;
				$http({
					method: 'POST',
					url: 'http://localhost:8000/credentials',
					data:forgotPasswordValues,
						}).then(function successCallback(response) {
							alert(response.data);
						}, function errorCallback(response) {
							alert("error");
						});
		}
	};

})