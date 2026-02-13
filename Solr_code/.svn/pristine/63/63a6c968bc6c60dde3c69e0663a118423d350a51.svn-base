registrationApp = angular.module('registrationApp',[])

registrationApp.controller('registrationController',function($scope,$http){

	var registerUserValues={};
	var checkValidField=false;
	$scope.errorMessageShow=false;

	$scope.passwordMatchCheck=function(){
		if($scope.user.confirmPassword!=$scope.user.password){
			$scope.passwordMatch=true;
			checkValidField=false;
			return false;
		}
		$scope.passwordMatch=false;
		checkValidField=true;
	}


	$scope.passwordValueCheck=function(){
		var passwordVal = $scope.user.password;
		if (( passwordVal.match(/[~`!@#$%^&*()_-]/) || passwordVal.match(/[\+\=\:\;\?\<\>\,\.\{\}\|]/) || passwordVal.match(/[\\\/]/) || passwordVal.match(/\[/) || passwordVal.match(/\]/) || passwordVal.match(/ /))&&(passwordVal.match(/\d+/))&& ( passwordVal.match(/[a-zA-Z]+/))){
			$scope.passwordCheck = false;
			checkValidField=true;
			return false;
		}
		$scope.passwordCheck = true;
		checkValidField=false;
	}

	$scope.registerUser=function(checkValidForm){
		if(checkValidField && checkValidForm){
			registerUserValues =$scope.user;
				$http({
					method: 'POST',
					url: '/admin/service/v1/profile/createuser',
					data:registerUserValues,
						}).then(function successCallback(response) {
							if(response.data.success==false){
                $scope.errorData = response.data.propAndErrorMsg.username;
              	$scope.errorMessageShow=true;
              }
              else{
              	window.location.href = "profile.html";
              }
						}, function errorCallback(response) {
							$scope.errorMessageShow=true;
						});
		}
	};
});