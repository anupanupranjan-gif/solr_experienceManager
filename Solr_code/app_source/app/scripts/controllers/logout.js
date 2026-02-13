define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:LogoutCtrl
   * @description
   * # LogoutCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.LogoutCtrl', [])
    .controller('LogoutCtrl', ['$rootScope','$scope','$location','UserService',function ($rootScope,$scope,$location,userService) {
      var checkForRedirect = function(status){
        if(!status){
          $location.path('/signin');
          $location.replace();
        }
        else {
          userService.logoutUser(function(){
            userService.setUserObject({});
            $location.path('/signin');
          });
        }
      };
      userService.checkUserStatus();
      $scope.$on('user_object.update', function () {
        $scope.status = userService.getUserStatus();
        checkForRedirect($scope.status);
      });
      $rootScope.locationPath = $location.path();
    }]);
});
