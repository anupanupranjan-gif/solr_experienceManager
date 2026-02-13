define(['angular','jquery','parsleyjs'], function (angular,$) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:CreateUserCtrl
   * @description
   * # CreateUserCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.CreateUserCtrl', [])
    .controller('CreateUserCtrl', ['$rootScope','$scope','$location','$timeout','UserService',function ($rootScope,$scope,$location,$timeout,userService) {
      this.profile = {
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
      var checkForRedirect = function (status) {
        if (!status) {
          $location.path('/signin/'+encodeURIComponent($location.path()));
          $location.replace();
        } else {
          $scope.profile = userService.getUserObject();
          if(!($scope.profile.userRole.roleName === 'SYSTEM_ADMIN' || $scope.profile.userRole.roleName === 'ADMIN')) {
            $location.path('/dashboard');
            $location.replace();
          }
        }
      };
      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });

      $rootScope.locationPath = $location.path();
      var that = this;
      $timeout(function(){
        that.$profileForm = $('#profileForm').parsley();
      });
      that.createUser = function(){
        var x = that.$profileForm.validate();
        if(x) {
          console.log(that.profile.params);
          userService.createUser(that.profile.params,function(response){
            if(!response.error){
              window.alert('Account has been created successfully.');
              $location.path('/users');
            } else {
              window.alert('Something not nice');
            }
          });
        }
      };
    }]);
});
