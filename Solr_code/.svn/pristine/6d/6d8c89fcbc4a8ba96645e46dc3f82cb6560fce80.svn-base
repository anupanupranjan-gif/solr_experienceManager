define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:SignupCtrl
   * @description
   * # SignupCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.SignupCtrl', [])
    .controller('SignupCtrl', ['$rootScope','$scope','$location','UserService',function ($rootScope,$scope,$location,userService) {
      this.profile= {
        params : {
          //accountId :'50001',
          password : '',
          confirmPassword : '',
          email:'',
          firstName:'',
          lastName:'',
          phoneNumber:''
        }
      };
      /*var checkForRedirect = function(status){
        if(status){
          $location.path('/dashboard');
          $location.replace();
        }
      };*/
      userService.checkUserStatus();
      /*$scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });*/

      $rootScope.locationPath = $location.path();
      var that = this;
      that.createUser = function(){
        userService.createUser(that.profile.params,function(response){
          if(!response.error){
            window.alert('Account has been created successfully.\nPlease login with your credentials');
            $location.path('/signin');
          } else {
            window.alert('Something not nice');
          }
        });
      };
    }]);
});
