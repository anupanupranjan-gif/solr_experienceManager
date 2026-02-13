define(['angular'], function (angular) {
  'use strict';

  /**
   * @ngdoc function
   * @name c360App.controller:ChangepasswordCtrl
   * @description
   * # ChangepasswordCtrl
   * Controller of the c360App
   */
  angular.module('c360App.controllers.ChangepasswordCtrl', [])
    .controller('ChangepasswordCtrl', ['$rootScope','$scope','$location','UserService',function ($rootScope,$scope,$location,userService) {
      var checkForRedirect = function(status){
        if(!status){
          $location.path('/signin/'+encodeURIComponent($location.path()));
          $location.replace();
        } else {
          $scope.profile = userService.getUserObject();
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
