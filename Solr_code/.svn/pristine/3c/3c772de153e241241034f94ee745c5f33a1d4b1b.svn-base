define(['angular','jquery','parsleyjs'], function (angular,$) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:ForgotpasswordCtrl
   * @description
   * # ForgotpasswordCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.ForgotpasswordCtrl', [])
    .controller('ForgotpasswordCtrl',['$rootScope','$scope','$timeout','$location','UserService',function ($rootScope,$scope,$timeout,$location,userService) {
      this.params = {
        email : ''
      };
      var that = this;
      var checkForRedirect = function(status){
        if(status){
          $location.path('/dashboard');
          $location.replace();
          $scope.profile = userService.getUserObject();
        }
      };
      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });
      $rootScope.locationPath = $location.path();
      $timeout(function(){
        that.$passwordForm = $('#passwordForm').parsley();
      });
      that.forgotPasswordAction = function(){
        var x = that.$passwordForm.validate();
        if(x) {
          userService.forgotPassword(that.params,function(response){
            if(!response.error){
              window.alert('An email with instructions for resetting password has been sent to your registered email');
              $location.path('/signin');
            } else {
              window.alert('Invalid Credentials.');
            }
          });
        }
      };
    }]);
});
