var changePasswordApp = angular.module('changePasswordApp',[])

changePasswordApp.controller('changePasswordController',function($scope,$http){
	
	var changePasswordValues = {};
	var checkValidField=false;
	
	$scope.passwordCheck = function(){
		
		var passwordVal=$scope.user.newPassword;
		if(( passwordVal.match(/[~`!@#$%^&*()_-]/) || passwordVal.match(/[\+\=\:\;\?\<\>\,\.\{\}\|]/) || passwordVal.match(/[\\\/]/) || passwordVal.match(/\[/) || passwordVal.match(/\]/) || passwordVal.match(/ /))&&(passwordVal.match(/\d+/))&& ( passwordVal.match(/[a-zA-Z]+/))){
			$scope.passwordValidation=false;
			checkValidField=true;
			return false;
		}
		$scope.passwordValidation=true;
	}
	
	$scope.passwordMatchCheck = function(){
		if($scope.user.newPassword!=$scope.user.confirmPassword){
			$scope.passwordMatchValidation = true;
			return false;
		}
		$scope.passwordMatchValidation = false;
		checkValidField=true;
	}
	
	$scope.changePassword=function(checkValidForm){
		if(checkValidField && checkValidForm){
			changePasswordValues =$scope.user.newPassword;
				$http({
					method: 'POST',
					url: 'http://localhost:8000/credentials',
					data:changePasswordValues,
						}).then(function successCallback(response) {
							alert(response.data);
						}, function errorCallback(response) {
							alert("error");
						});
		}
	};
	
});