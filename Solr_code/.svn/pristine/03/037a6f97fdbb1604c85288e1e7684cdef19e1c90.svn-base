
 var analyticApp=angular.module('analyticApp',[]);

 analyticApp.controller('analyticController', function($scope, $http){

  var uservalues={};

  $scope.errorMessageShow=false;
  $scope.loginUser=function(checkValidForm){


    if(checkValidForm){
      uservalues =$scope.user;
      var alertaSuccessMessage;
        $http({
          method: 'POST',
          url: '/admin/service/v1/profile/login',
          data:uservalues,
            }).then(function successCallback(response) {
              alertaSuccessMessage = response.data.success;
              if(response.data.success==false){
                $scope.errorData = response.data.propAndErrorMsg.username;
              $scope.errorMessageShow=true;
              }
              else{
              	window.location.href = "profile.html";
              }
              displayAlert();	
            }, function errorCallback(response) {
                $scope.errorMessageShow=true;
            });
            var displayAlert=function(){

            }
    }
  };
 });

