define(['angular','jquery','parsleyjs'], function (angular,$) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:SigninCtrl
   * @description
   * # SigninCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.SigninCtrl', [])
    .controller('SigninCtrl', ['$rootScope','$scope','$location','$timeout','$routeParams','UserService',function ($rootScope,$scope,$location,$timeout,$routeParams,userService) {
      this.params = {
        email : '',
        password : ''
      };
      var that = this;
      that.showErrorMsg = false;
      var checkForRedirect = function(status){
        if(status){
          $scope.profile = userService.getUserObject();
          var redirectURL = $routeParams.redirectURL;
          redirectURL = redirectURL ? decodeURIComponent(redirectURL) : '/dashboard';
          console.log(redirectURL);
          $location.path(redirectURL);
          $location.replace();
        }
      };
      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });
      $rootScope.locationPath = $location.path();
      $timeout(function(){
        that.$profileForm = $('#profileForm').parsley();
      });
      that.loginAction = function(){
        var x = that.$profileForm.validate();
        if(x) {
          userService.loginUser(that.params,function(response){
            if(response && response.user){
              userService.setUserObject(response.user);
            } else {
              that.showErrorMsg = true;
            }
          });
        }
      };
    }]);
});
