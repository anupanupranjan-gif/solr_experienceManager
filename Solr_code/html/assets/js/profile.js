var profileApp = angular.module('profileApp',[])

profileApp.controller('profileController',function($scope,$http){
	console.log("trueascas");
	$scope.profile={};
	$scope.edit=[false, false, false, false, false, false];
	var profileValues={};
	var editArrayLength=$scope.edit.length;
	$scope.valuesEdited=false;
/*	$scope.profile.firstName="Harish";
	$scope.profile.lastName="Bankada";
	$scope.profile.userName="harishBankada";
	$scope.profile.email="bankadaharish@yahoo.com";
	$scope.profile.dateOfbirth=Date();;
	$scope.profile.phoneNumber="";*/
 	$scope.profile={};
  $http({
					method: 'GET',
					url: '/admin/service/v1/profile/account',
					data:profileValues,
						}).then(function successCallback(response) {
							$scope.profile=response.data.user;

						}, function errorCallback(response) {
						});


	if($scope.profile.phoneNumber==""){
		$scope.profile.phoneNumber="Not provided";
	}


	$scope.edit=function(arrayPosition){
		$scope.edit[arrayPosition]=true;
		$scope.valuesEdited=true;
	}
	$scope.saveProfile=function(checkValidForm){
		if($scope.profile.phoneNumber==""){
			$scope.profile.phoneNumber="Not provided";
		}
		for (i = 0; i < editArrayLength; i++) {
			$scope.edit[i]=false;
		}
		if(checkValidForm=true){
			$scope.valuesEdited=false;
			profileValues =$scope.profile;
				$http({
					method: 'POST',
					url: '/admin/service/v1/profile/editaccount',
					data:profileValues,
						}).then(function successCallback(response) {
						}, function errorCallback(response) {
						});
		}
	};
});